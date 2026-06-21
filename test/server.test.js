'use strict';

/* Tests for the HTTP service. Boots the real server on an ephemeral port and
 * exercises the endpoints. Hermetic via PRTRACKER_HOME → temp dir with a snapshot. */

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'prtracker-srv-'));
process.env.PRTRACKER_HOME = TMP;

// Seed one snapshot so /api/prs has something to return.
const engine = require('../engine');
const SEED = [{ repository: 'acme/x', pr_number: 7, title: 'seed PR', author: 'octo[bot]', status: 'new' }];
engine.writeSnapshot(SEED);

const { createServer } = require('../server');

let server, base;
test.before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});
test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  fs.rmSync(TMP, { recursive: true, force: true });
});

test('GET /api/health → ok', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.ok, true);
  assert.strictEqual(body.name, 'prtracker');
});

test('GET /api/prs → latest snapshot mapped to the web UI shape', async () => {
  const res = await fetch(`${base}/api/prs`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  // Mapped payload: { org, run, repos, prs }.
  assert.ok(Array.isArray(body.prs) && body.prs.length === 1);
  const pr = body.prs[0];
  assert.strictEqual(pr.id, 7);
  assert.strictEqual(pr.repo, 'x');         // owner stripped
  assert.strictEqual(pr.title, 'seed PR');
  assert.strictEqual(pr.bot, true);          // octo[bot]
  assert.strictEqual(body.run.calls, 1);     // one 'new' entry
  assert.deepStrictEqual(body.repos, [{ name: 'x', open: 1 }]);
});

test('unknown /api route → 404 JSON', async () => {
  const res = await fetch(`${base}/api/nope`);
  assert.strictEqual(res.status, 404);
  const body = await res.json();
  assert.strictEqual(body.error, 'not_found');
});

test('non-api path with no built web/ → 503 with a build hint', async () => {
  // This repo checkout may or may not have web/dist; accept either the built
  // index.html (200) or the "not built" hint (503).
  const res = await fetch(`${base}/`);
  assert.ok(res.status === 200 || res.status === 503, `got ${res.status}`);
  if (res.status === 503) {
    const body = await res.json();
    assert.strictEqual(body.error, 'web_not_built');
  }
});
