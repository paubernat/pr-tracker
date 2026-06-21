#!/usr/bin/env node
'use strict';

/*
 * prtracker — motor de seguimiento de PRs abiertas de una organización de GitHub.
 *
 * Subcomandos:
 *   run                       Genera un snapshot ~/prtracker/<ts>.json con las PRs abiertas.
 *   clean                     Borra todos los snapshots menos el más reciente.
 *   view [--sort branch|time] Muestra el snapshot más reciente de forma bonita.
 *                             [--file <ts>.json]
 *
 * La "parte tonta" (listar, comparar, ordenar, ficheros) va en código.
 * A Claude (claude -p) solo se le piden los campos inteligentes:
 *   what_it_does, latest_changes, suggestions.
 */

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

// ---------------------------------------------------------------------------
// Config / storage — shared with the HTTP service via engine/storage.js
// ---------------------------------------------------------------------------
const {
  DEFAULT_OWNER, BASE_DIR, CONFIG_PATH, DATA_DIR,
  loadConfig, ensureDataDir, listSnapshots, latestSnapshotPath,
  loadSnapshot, snapshotFilename,
} = require('./engine/storage');
const { checksFromRollup } = require('./engine/presenter');

const DIFF_MAX_CHARS = 60000; // recorte de diffs grandes antes de pasarlos a Claude
const SEARCH_LIMIT = 200;
const CLAUDE_TIMEOUT_MS = 120000;
const MAX_BUFFER = 64 * 1024 * 1024;

// `claude -p` throttles after a short burst of rapid calls (observed: ~6 in a row,
// then the rest fail). The failure is transient, so we back off and retry, and we
// pace calls so we hit the limit less often.
const CLAUDE_RETRIES = 3;        // reintentos tras el primer intento → 4 intentos totales
const CLAUDE_BACKOFF_MS = 5000;  // espera exponencial: 5s, 10s, 20s
const CLAUDE_PACE_MS = 1200;     // respiro entre PRs que llaman a Claude
// Centinela cuando, aun con reintentos, no se obtiene resumen. Se usa también para
// forzar el recálculo de esa PR en el siguiente run (no se cachea como válido).
const SUMMARY_FAILED = '(no se pudo generar el resumen automático)';

// Pausa síncrona (el bucle de run usa execFileSync, así que bloqueamos el hilo).
function sleep(ms) {
  if (ms > 0) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

// ---------------------------------------------------------------------------
// Colores ANSI
// ---------------------------------------------------------------------------
const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
};
const paint = (s, ...codes) => codes.join('') + s + C.reset;

// ---------------------------------------------------------------------------
// Helpers de proceso
// ---------------------------------------------------------------------------
function sh(cmd, args, opts = {}) {
  return execFileSync(cmd, args, {
    encoding: 'utf8',
    maxBuffer: MAX_BUFFER,
    ...opts,
  });
}

// Igual que sh pero devuelve { ok, stdout, stderr } en vez de lanzar.
function shSafe(cmd, args, opts = {}) {
  try {
    const stdout = sh(cmd, args, opts);
    return { ok: true, stdout, stderr: '' };
  } catch (err) {
    return {
      ok: false,
      stdout: err.stdout ? String(err.stdout) : '',
      stderr: err.stderr ? String(err.stderr) : String(err.message || err),
    };
  }
}

function ghJson(args) {
  const out = sh('gh', args);
  return JSON.parse(out);
}

// ---------------------------------------------------------------------------
// Preflight
// ---------------------------------------------------------------------------
function preflight() {
  const auth = shSafe('gh', ['auth', 'status']);
  if (!auth.ok) {
    fail(
      'gh no está autenticado o no está instalado.\n' +
        'Ejecuta `gh auth login` (o instala GitHub CLI) y vuelve a intentarlo.'
    );
  }
  const claude = shSafe(process.platform === 'win32' ? 'where' : 'which', ['claude']);
  if (!claude.ok || !claude.stdout.trim()) {
    fail(
      'No encuentro el CLI `claude` en el PATH.\n' +
        'Instala Claude Code (claude) y asegúrate de que `claude -p` funciona.'
    );
  }
}

function fail(msg) {
  console.error(paint('✖ ', C.red, C.bold) + msg);
  process.exit(1);
}

// Snapshot/config helpers (ensureDataDir, listSnapshots, latestSnapshotPath,
// loadSnapshot, snapshotFilename) now live in engine/storage.js — imported above.

// ---------------------------------------------------------------------------
// Texto / diffs
// ---------------------------------------------------------------------------
function truncate(text, max = DIFF_MAX_CHARS) {
  if (!text) return '';
  if (text.length <= max) return text;
  return text.slice(0, max) + `\n… [truncado, ${text.length - max} chars omitidos]`;
}

function formatComments(comments) {
  if (!Array.isArray(comments) || !comments.length) return '';
  return comments
    .map((c) => `- @${(c.author && c.author.login) || '?'}: ${(c.body || '').trim()}`)
    .join('\n');
}

function formatReviews(reviews) {
  if (!Array.isArray(reviews) || !reviews.length) return '';
  return reviews
    .map((r) => {
      const who = (r.author && r.author.login) || '?';
      const state = r.state || '';
      const body = (r.body || '').trim();
      return `- @${who} [${state}]${body ? ': ' + body : ''}`;
    })
    .join('\n');
}

// ---------------------------------------------------------------------------
// Claude
// ---------------------------------------------------------------------------
function buildClaudePrompt({ title, diff, incrementalDiff, comments, reviews, isNew }) {
  const parts = [];
  parts.push('Eres un asistente que analiza Pull Requests de GitHub.');
  parts.push(
    'Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional ni bloques de markdown, con EXACTAMENTE estas claves:'
  );
  parts.push('{"what_it_does": "...", "latest_changes": "...", "suggestions": "..."}');
  parts.push('');
  parts.push('- what_it_does: resumen conciso (2-4 frases) en español de qué hace esta PR.');
  if (isNew) {
    parts.push('- latest_changes: es una PR nueva, así que escribe exactamente "PR nueva".');
  } else {
    parts.push(
      '- latest_changes: en español, qué se ha añadido o cambiado en la PR desde la última ' +
        'revisión, basándote en el DIFF INCREMENTAL. Si el diff incremental está vacío, escribe "Cambios menores".'
    );
  }
  parts.push(
    '- suggestions: en español, una sugerencia útil para un comentario de review ' +
      '(riesgos, posibles bugs, mejoras, dudas). Si todo se ve correcto, dilo brevemente.'
  );
  parts.push('');
  parts.push(`TÍTULO DE LA PR: ${title}`);
  parts.push('');
  parts.push('=== DIFF COMPLETO ===');
  parts.push(diff || '(sin diff)');
  if (!isNew) {
    parts.push('');
    parts.push('=== DIFF INCREMENTAL (desde la última ejecución) ===');
    parts.push(incrementalDiff || '(vacío)');
  }
  if (comments) {
    parts.push('');
    parts.push('=== COMENTARIOS ===');
    parts.push(comments);
  }
  if (reviews) {
    parts.push('');
    parts.push('=== REVIEWS ===');
    parts.push(reviews);
  }
  return parts.join('\n');
}

function parseClaudeJson(raw) {
  if (!raw) return null;
  let text = raw.trim();
  // Quitar fences ```json ... ```
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  // Extraer el primer objeto {...}
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end === -1 || end < start) return null;
  const candidate = text.slice(start, end + 1);
  try {
    return JSON.parse(candidate);
  } catch {
    return null;
  }
}

// Una sola llamada cruda a claude -p.
function callClaude(prompt) {
  const res = shSafe('claude', ['-p'], { input: prompt, timeout: CLAUDE_TIMEOUT_MS });
  if (!res.ok) return { fields: null, raw: res.stderr };
  const parsed = parseClaudeJson(res.stdout);
  return { fields: parsed, raw: res.stdout };
}

// Llama a claude con backoff exponencial: el throttling de claude -p es transitorio,
// así que esperar y reintentar recupera la mayoría de fallos en ráfaga.
function callClaudeRetry(prompt) {
  for (let attempt = 0; attempt <= CLAUDE_RETRIES; attempt++) {
    const { fields, raw } = callClaude(prompt);
    if (fields) return { fields, raw };
    if (attempt < CLAUDE_RETRIES) {
      const wait = CLAUDE_BACKOFF_MS * Math.pow(2, attempt); // 5s, 10s, 20s
      console.log(paint('    ↻ ', C.gray) + `sin respuesta, reintentando en ${Math.round(wait / 1000)}s (${attempt + 2}/${CLAUDE_RETRIES + 1})`);
      sleep(wait);
    }
  }
  return { fields: null, raw: '' };
}

function smartFields(pr, prev, status) {
  const repo = pr.repository;
  const num = pr.number;
  const isNew = status === 'new';

  // Datos extra de la PR (rama, head SHA, base, diffstat, checks, comentarios, reviews).
  // Todo esto sale de gh — no consume llamadas a Claude — y alimenta la barra lateral
  // y la cabecera de detalle (Fase 1).
  let view = {};
  const viewRes = shSafe('gh', [
    'pr', 'view', String(num), '--repo', repo,
    '--json', 'headRefName,headRefOid,baseRefName,isDraft,additions,deletions,changedFiles,statusCheckRollup,comments,reviews',
  ]);
  if (viewRes.ok) {
    try { view = JSON.parse(viewRes.stdout); } catch { view = {}; }
  }
  const branch = view.headRefName || (prev && prev.branch) || '';
  const headOid = view.headRefOid || '';
  const meta = {
    base: view.baseRefName || (prev && prev.base) || 'main',
    is_draft: typeof view.isDraft === 'boolean' ? view.isDraft : !!(prev && prev.is_draft),
    additions: Number.isFinite(view.additions) ? view.additions : (prev && prev.additions) || 0,
    deletions: Number.isFinite(view.deletions) ? view.deletions : (prev && prev.deletions) || 0,
    changed_files: Number.isFinite(view.changedFiles) ? view.changedFiles : (prev && prev.changed_files) || 0,
    checks: view.statusCheckRollup ? checksFromRollup(view.statusCheckRollup) : (prev && prev.checks) || { passed: 0, failed: 0, pending: 0 },
  };

  // Diff completo
  const diffRes = shSafe('gh', ['pr', 'diff', String(num), '--repo', repo]);
  const diff = truncate(diffRes.ok ? diffRes.stdout : '');

  // Diff incremental desde la última ejecución (solo updated con head previo)
  let incrementalDiff = '';
  if (!isNew && prev && prev.head_oid && headOid && prev.head_oid !== headOid) {
    const cmp = shSafe('gh', [
      'api', `repos/${repo}/compare/${prev.head_oid}...${headOid}`,
    ]);
    if (cmp.ok) {
      try {
        const data = JSON.parse(cmp.stdout);
        const commitMsgs = (data.commits || [])
          .map((c) => `* ${(c.commit && c.commit.message || '').split('\n')[0]}`)
          .join('\n');
        const patches = (data.files || [])
          .map((f) => `--- ${f.filename} (${f.status})\n${f.patch || ''}`)
          .join('\n');
        incrementalDiff = truncate(`${commitMsgs}\n\n${patches}`.trim());
      } catch {
        incrementalDiff = '';
      }
    }
  }

  const prompt = buildClaudePrompt({
    title: pr.title,
    diff,
    incrementalDiff,
    comments: formatComments(view.comments),
    reviews: formatReviews(view.reviews),
    isNew,
  });

  const { fields } = callClaudeRetry(prompt);

  if (!fields) {
    return {
      branch,
      head_oid: headOid,
      ...meta,
      what_it_does: SUMMARY_FAILED,
      latest_changes: isNew ? 'PR nueva' : '',
      suggestions: '',
    };
  }

  return {
    branch,
    head_oid: headOid,
    ...meta,
    what_it_does: String(fields.what_it_does || '').trim(),
    latest_changes: isNew ? 'PR nueva' : String(fields.latest_changes || '').trim(),
    suggestions: String(fields.suggestions || '').trim(),
  };
}

// ---------------------------------------------------------------------------
// Subcomando: run
// ---------------------------------------------------------------------------
function cmdRun() {
  preflight();
  ensureDataDir();

  // 1) Listar PRs abiertas (según config persistente)
  const { owner, repos } = loadConfig();
  const searchArgs = [
    'search', 'prs',
    '--state', 'open',
    '--limit', String(SEARCH_LIMIT),
    '--json', 'number,title,repository,author,createdAt,updatedAt,url',
  ];
  if (!repos.length) {
    fail(
      'No hay repos configurados.\n' +
        'Configura cuáles rastrear con `prtracker set-repos <repo> [<repo>…]` y vuelve a intentarlo.'
    );
  }
  for (const r of repos) searchArgs.push('--repo', `${owner}/${r}`);

  console.log(paint('› ', C.cyan) + 'Listando PRs abiertas…');
  let prs;
  try {
    prs = ghJson(searchArgs);
  } catch (err) {
    fail('No pude listar las PRs con gh:\n' + (err.stderr || err.message || err));
  }

  // Normalizar
  prs = prs.map((p) => ({
    number: p.number,
    title: p.title,
    repository:
      (p.repository && (p.repository.nameWithOwner || p.repository.name)) || '',
    author: (p.author && p.author.login) || '',
    url: p.url,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
  }));

  // 2) Snapshot anterior
  const prevPath = latestSnapshotPath();
  const prevEntries = prevPath ? loadSnapshot(prevPath) : [];
  const prevMap = new Map();
  for (const e of prevEntries) prevMap.set(`${e.repository}#${e.pr_number}`, e);

  const keyOf = (p) => `${p.repository}#${p.number}`;
  const currentKeys = new Set(prs.map(keyOf));

  // 3) PRs desaparecidas (cerradas / merged)
  for (const e of prevEntries) {
    const k = `${e.repository}#${e.pr_number}`;
    if (!currentKeys.has(k)) {
      console.log(paint('⚠ ', C.yellow) + `PR cerrada/merged desde la última vez: ${k} — ${e.title}`);
    }
  }

  // 4) Construir entradas
  const entries = [];
  let claudeCalls = 0;
  for (const p of prs) {
    const prev = prevMap.get(keyOf(p));
    let status;
    if (!prev) status = 'new';
    else if (prev.updated_at !== p.updatedAt) status = 'updated';
    else if (prev.what_it_does === SUMMARY_FAILED || !prev.what_it_does) status = 'updated'; // reintentar resumen fallido
    else status = 'unchanged';

    let fields;
    if (status === 'unchanged') {
      fields = {
        branch: prev.branch || '',
        head_oid: prev.head_oid || '',
        base: prev.base || 'main',
        is_draft: !!prev.is_draft,
        additions: prev.additions || 0,
        deletions: prev.deletions || 0,
        changed_files: prev.changed_files || 0,
        checks: prev.checks || { passed: 0, failed: 0, pending: 0 },
        what_it_does: prev.what_it_does || '',
        latest_changes: '',
        suggestions: prev.suggestions || '',
      };
    } else {
      if (claudeCalls > 0) sleep(CLAUDE_PACE_MS); // respiro entre llamadas para no llegar al límite
      claudeCalls++;
      const tag = status === 'new' ? paint('NEW', C.green) : paint('UPD', C.yellow);
      console.log(`  ${tag} ${keyOf(p)} — ${p.title}`);
      fields = smartFields(p, prev, status);
    }

    entries.push({
      repository: p.repository,
      branch: fields.branch,
      base: fields.base,
      is_draft: fields.is_draft,
      additions: fields.additions,
      deletions: fields.deletions,
      changed_files: fields.changed_files,
      checks: fields.checks,
      what_it_does: fields.what_it_does,
      latest_changes: fields.latest_changes,
      suggestions: fields.suggestions,
      pr_number: p.number,
      title: p.title,
      author: p.author,
      url: p.url,
      created_at: p.createdAt,
      updated_at: p.updatedAt,
      head_oid: fields.head_oid,
      status,
    });
  }

  // 5) Orden FIFO: más antigua (created_at) primero
  entries.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));

  // 6) Escribir snapshot
  const outName = snapshotFilename();
  const outPath = path.join(DATA_DIR, outName);
  fs.writeFileSync(outPath, JSON.stringify(entries, null, 2) + '\n');

  console.log(
    paint('✔ ', C.green, C.bold) +
      `${entries.length} PRs · ${claudeCalls} llamadas a Claude · escrito ${path.join('~', 'prtracker', outName)}`
  );
}

// ---------------------------------------------------------------------------
// Subcomando: set-repos
// ---------------------------------------------------------------------------
function cmdSetRepos(argv) {
  ensureDataDir();
  const cfg = loadConfig();

  if (!argv.length) {
    if (cfg.repos.length) {
      console.log(paint('Repos rastreados:', C.bold));
      for (const r of cfg.repos) console.log('  · ' + cfg.owner + '/' + r);
    } else {
      console.log(`Sin repos configurados — se rastrea toda la org "${cfg.owner}".`);
    }
    console.log(paint(`\nUso: prtracker set-repos <repo> [<repo>…]`, C.dim));
    return;
  }

  const repos = argv.filter(Boolean);
  const next = { owner: cfg.owner, repos };
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(next, null, 2) + '\n');
  console.log(
    paint('✔ ', C.green, C.bold) +
      `Guardados ${repos.length} repos en ${path.join('~', 'prtracker', 'config.json')}:`
  );
  for (const r of repos) console.log('  · ' + cfg.owner + '/' + r);
}

// ---------------------------------------------------------------------------
// Subcomando: clean
// ---------------------------------------------------------------------------
function cmdClean() {
  const all = listSnapshots();
  if (all.length <= 1) {
    console.log(paint('› ', C.cyan) + `Nada que limpiar (${all.length} snapshot).`);
    return;
  }
  const keep = all[all.length - 1];
  let removed = 0;
  for (const f of all.slice(0, -1)) {
    fs.unlinkSync(path.join(DATA_DIR, f));
    removed++;
  }
  console.log(
    paint('✔ ', C.green, C.bold) + `Borrados ${removed} snapshots. Conservado: ${keep}`
  );
}

// ---------------------------------------------------------------------------
// Subcomando: view
// ---------------------------------------------------------------------------
function parseFlags(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--sort') flags.sort = argv[++i];
    else if (argv[i] === '--file') flags.file = argv[++i];
  }
  return flags;
}

function statusBadge(status) {
  if (status === 'new') return paint(' NEW ', C.green, C.bold);
  if (status === 'updated') return paint(' UPD ', C.yellow, C.bold);
  return paint(' --- ', C.gray);
}

function cmdView(argv) {
  const flags = parseFlags(argv);
  const sort = flags.sort || 'time';
  let file;
  if (flags.file) {
    file = path.isAbsolute(flags.file) ? flags.file : path.join(DATA_DIR, flags.file);
  } else {
    file = latestSnapshotPath();
  }
  if (!file || !fs.existsSync(file)) {
    fail('No hay ningún snapshot. Ejecuta `prtracker run` primero.');
  }

  const entries = loadSnapshot(file);
  if (sort === 'branch') {
    entries.sort((a, b) => String(a.branch).localeCompare(String(b.branch)));
  } else {
    entries.sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
  }

  const header = `${path.basename(file)}  ·  ${entries.length} PRs  ·  orden: ${sort}`;
  console.log('\n' + paint(header, C.bold, C.cyan));
  console.log(paint('─'.repeat(Math.min(header.length, 80)), C.gray) + '\n');

  for (const e of entries) {
    const age = String(e.created_at).slice(0, 10);
    console.log(
      statusBadge(e.status) + ' ' +
        paint(e.repository, C.bold) + paint(`#${e.pr_number}`, C.gray) +
        '  ' + paint(e.branch, C.magenta)
    );
    console.log('  ' + paint(e.title, C.bold));
    console.log('  ' + paint(`@${e.author} · creada ${age} · ${e.url}`, C.dim));
    if (e.what_it_does)
      console.log('  ' + paint('Qué hace:', C.cyan) + ' ' + e.what_it_does);
    if (e.latest_changes && e.latest_changes !== 'PR nueva')
      console.log('  ' + paint('Últimos cambios:', C.yellow) + ' ' + e.latest_changes);
    if (e.suggestions)
      console.log('  ' + paint('Sugerencias:', C.green) + ' ' + e.suggestions);
    console.log('');
  }
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------
function main() {
  const [, , cmd, ...rest] = process.argv;
  switch (cmd) {
    case 'run':
      cmdRun();
      break;
    case 'set-repos':
      cmdSetRepos(rest);
      break;
    case 'clean':
      cmdClean();
      break;
    case 'view':
      cmdView(rest);
      break;
    default:
      console.log(
        'Uso:\n' +
          '  prtracker set-repos <repo>…         Guarda los repos a rastrear (~/prtracker/config.json)\n' +
          '  prtracker run                       Genera un snapshot de las PRs abiertas\n' +
          '  prtracker clean                     Borra todos los snapshots menos el último\n' +
          '  prtracker view [--sort branch|time] Muestra el snapshot más reciente\n' +
          '                 [--file <ts>.json]\n'
      );
      if (cmd && cmd !== 'help' && cmd !== '--help' && cmd !== '-h') process.exit(1);
  }
}

main();
