'use strict';

/*
 * server/ — the thin HTTP layer between the web app and the engine.
 *
 * Zero-dependency Node http server.
 *   - GET  /api/health         → liveness
 *   - GET  /api/prs            → latest ~/prtracker snapshot, mapped to the web UI
 *                                shape ({ org, run, repos, prs }); empty until a run exists
 *   - POST /api/run            → kick a real `prtracker run` in the background (202)
 *   - serves web/dist/ in production (built front-end), if present
 *
 * In dev, the front-end runs on the Vite dev server (web/, port 5173) and proxies
 * /api here. Later phases add /api/pr/:repo/:n/diff and the /api/ai/* family.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const engine = require('../engine');

const PORT = process.env.PORT || 8787;
const DIST = path.join(__dirname, '..', 'web', 'dist');
const CLI = path.join(__dirname, '..', 'prtracker.js');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function sendJson(res, status, body) {
  const data = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(data);
}

function latestRunAt() {
  const p = engine.latestSnapshotPath();
  if (!p) return null;
  try { return fs.statSync(p).mtime.toISOString(); } catch { return null; }
}

function handleApi(req, res, url) {
  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, phase: 1, name: 'prtracker' });
  }
  if (req.method === 'GET' && url.pathname === '/api/prs') {
    // Latest ~/prtracker snapshot, mapped to the web UI shape. Empty payload
    // (prs: []) until `prtracker run` has produced a snapshot.
    const entries = engine.loadLatestSnapshot();
    const { owner } = engine.loadConfig();
    const payload = engine.toClientPayload(entries, new Date().toISOString(), {
      org: owner,
      runAt: latestRunAt(),
    });
    return sendJson(res, 200, payload);
  }
  if (req.method === 'POST' && url.pathname === '/api/run') {
    // Kick a real run (gh + claude per new/updated PR) in the background and
    // return immediately; the client polls GET /api/prs for the fresh snapshot.
    // Heavy + slow — fire-and-forget for now (progress/cost streaming is later).
    const child = spawn(process.execPath, [CLI, 'run'], { detached: true, stdio: 'ignore' });
    child.unref();
    return sendJson(res, 202, { started: true });
  }
  return sendJson(res, 404, { error: 'not_found', path: url.pathname });
}

// Serve a built file from web/dist (production only). SPA fallback to index.html.
function serveStatic(req, res, url) {
  if (!fs.existsSync(DIST)) {
    return sendJson(res, 503, {
      error: 'web_not_built',
      hint: 'Run `npm --prefix web run dev` (dev) or `npm --prefix web run build` (prod).',
    });
  }
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' || rel === '') rel = '/index.html';
  let file = path.join(DIST, rel);
  if (!file.startsWith(DIST)) return sendJson(res, 403, { error: 'forbidden' });
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, 'index.html');
  const ext = path.extname(file);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith('/api/')) return handleApi(req, res, url);
    return serveStatic(req, res, url);
  });
}

// Only listen when run directly (`node server/index.js`); tests import createServer.
if (require.main === module) {
  createServer().listen(PORT, () => {
    console.log(`prtracker service on http://localhost:${PORT}  (api: /api/health, /api/prs)`);
  });
}

module.exports = { createServer };
