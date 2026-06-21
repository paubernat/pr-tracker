'use strict';

/*
 * engine/presenter.js — pure mappers from a snapshot entry (the CLI's on-disk
 * shape) to the web UI shape (the `window.PRT_DATA` contract in
 * web/public/ds/data.js). No I/O, no gh, no claude — just shaping, so it's
 * trivially unit-testable. The HTTP service uses this for GET /api/prs.
 *
 * Snapshot entry (written by `prtracker run`):
 *   { repository: "owner/name", pr_number, title, author, url, branch, base,
 *     created_at, updated_at, head_oid, status,            // status: new|updated|unchanged
 *     is_draft, additions, deletions, changed_files, checks:{passed,failed,pending},
 *     what_it_does, latest_changes, suggestions, risks? }
 *
 * UI shape (per PR): { id, repo, state, branch, base, title, author, bot,
 *   created, age, adds, dels, files, labels, summary, suggestions,
 *   latest_changes, risks, checks, inline, url, status, head_oid }
 */

// "renovate[bot]" / "github-actions[bot]" → true.
function isBot(author) {
  return typeof author === 'string' && /\[bot\]\s*$/i.test(author.trim());
}

// "lookiero/buying-recommendation" → "buying-recommendation". Already-short stays.
function shortRepo(repository) {
  if (!repository) return '';
  const i = repository.indexOf('/');
  return i === -1 ? repository : repository.slice(i + 1);
}

// ISO timestamp → compact age string ("today" | "1d" | "26d"), relative to nowISO.
function relativeAge(fromISO, nowISO) {
  const from = Date.parse(fromISO);
  const now = Date.parse(nowISO);
  if (!Number.isFinite(from) || !Number.isFinite(now)) return '';
  const days = Math.floor((now - from) / 86400000);
  if (days <= 0) return 'today';
  return days + 'd';
}

// gh's statusCheckRollup (array of check runs / status contexts) → {passed,failed,pending}.
// Handles both shapes: check runs have status/conclusion; status contexts have state.
function checksFromRollup(rollup) {
  const out = { passed: 0, failed: 0, pending: 0 };
  if (!Array.isArray(rollup)) return out;
  const FAIL = ['FAILURE', 'TIMED_OUT', 'CANCELLED', 'ERROR', 'ACTION_REQUIRED', 'STARTUP_FAILURE'];
  for (const c of rollup) {
    const status = String(c.status || '').toUpperCase();      // check-run: QUEUED|IN_PROGRESS|COMPLETED
    const concl = String(c.conclusion || c.state || '').toUpperCase();
    if (status && status !== 'COMPLETED') { out.pending++; continue; }
    if (!status && (concl === 'PENDING' || concl === '')) { out.pending++; continue; }
    if (FAIL.includes(concl)) out.failed++;
    else out.passed++; // SUCCESS / NEUTRAL / SKIPPED / unknown-completed → benign
  }
  return out;
}

// Today we only track open PRs (the run searches --state open); draft is the one
// distinction. Merged/closed tracking is a later enhancement — honored if present.
function stateOf(entry) {
  if (entry.state) return entry.state;
  return entry.is_draft ? 'draft' : 'open';
}

function toClientPR(entry, nowISO) {
  return {
    id: entry.pr_number,
    repo: shortRepo(entry.repository),
    state: stateOf(entry),
    branch: entry.branch || '',
    base: entry.base || 'main',
    title: entry.title || '',
    author: entry.author || '',
    bot: isBot(entry.author),
    created: String(entry.created_at || '').slice(0, 10),
    age: relativeAge(entry.created_at, nowISO),
    adds: entry.additions || 0,
    dels: entry.deletions || 0,
    files: entry.changed_files || 0,
    labels: Array.isArray(entry.labels) ? entry.labels : [],
    summary: entry.what_it_does || '',
    suggestions: entry.suggestions || '',
    latest_changes: entry.latest_changes || '',
    risks: Array.isArray(entry.risks) ? entry.risks : [],   // Phase 2 fills this
    checks: entry.checks || { passed: 0, failed: 0, pending: 0 },
    inline: entry.inline || 0,
    url: entry.url || '',
    status: entry.status || '',
    head_oid: entry.head_oid || '',
  };
}

// Full payload matching window.PRT_DATA: { org, run, repos, prs }.
// meta: { org, runAt } — runAt is the latest snapshot's timestamp (ISO) or null.
function toClientPayload(entries, nowISO, meta = {}) {
  const list = Array.isArray(entries) ? entries : [];
  const prs = list.map((e) => toClientPR(e, nowISO));

  // Per-repo open counts, ordered by count desc then name.
  const counts = new Map();
  for (const e of list) {
    const r = shortRepo(e.repository);
    if (r) counts.set(r, (counts.get(r) || 0) + 1);
  }
  const repos = [...counts.entries()]
    .map(([name, open]) => ({ name, open }))
    .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));

  // "summaries" = PRs that actually called Claude last run (new|updated). Cost
  // isn't tracked yet (claude -p is free) → null; the UI omits it when null.
  const calls = list.filter((e) => e.status && e.status !== 'unchanged').length;

  return {
    org: meta.org || '',
    run: { at: meta.runAt || null, calls, cost: null },
    repos,
    prs,
  };
}

module.exports = {
  isBot,
  shortRepo,
  relativeAge,
  checksFromRollup,
  stateOf,
  toClientPR,
  toClientPayload,
};
