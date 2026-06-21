'use strict';

/* Tests for the engine storage/config layer. Zero-dependency: Node's built-in
 * test runner (node:test) + node:assert. Hermetic via PRTRACKER_HOME → temp dir. */

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Point the engine at a throwaway state dir BEFORE requiring it (BASE_DIR is read
// at module load). Each run gets its own temp dir.
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'prtracker-test-'));
process.env.PRTRACKER_HOME = TMP;

const engine = require('../engine');

test.after(() => { fs.rmSync(TMP, { recursive: true, force: true }); });

test('honors PRTRACKER_HOME for state dir', () => {
  assert.strictEqual(engine.BASE_DIR, TMP);
  assert.strictEqual(engine.CONFIG_PATH, path.join(TMP, 'config.json'));
});

test('loadConfig returns defaults when no config exists', () => {
  const cfg = engine.loadConfig();
  assert.strictEqual(cfg.owner, engine.DEFAULT_OWNER);
  assert.deepStrictEqual(cfg.repos, []);
});

test('saveConfig then loadConfig round-trips', () => {
  engine.saveConfig({ owner: 'acme', repos: ['a', 'b'] });
  const cfg = engine.loadConfig();
  assert.strictEqual(cfg.owner, 'acme');
  assert.deepStrictEqual(cfg.repos, ['a', 'b']);
});

test('saveConfig coerces a missing/invalid repos field to []', () => {
  engine.saveConfig({ owner: 'acme' });
  assert.deepStrictEqual(engine.loadConfig().repos, []);
});

test('listSnapshots / latestSnapshotPath / loadLatestSnapshot with no snapshots', () => {
  // Fresh temp dir for snapshot isolation.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prtracker-snap-'));
  process.env.PRTRACKER_HOME = dir;
  delete require.cache[require.resolve('../engine')];
  delete require.cache[require.resolve('../engine/storage')];
  const e2 = require('../engine');
  assert.deepStrictEqual(e2.listSnapshots(), []);
  assert.strictEqual(e2.latestSnapshotPath(), null);
  assert.deepStrictEqual(e2.loadLatestSnapshot(), []);
  fs.rmSync(dir, { recursive: true, force: true });
  // restore
  process.env.PRTRACKER_HOME = TMP;
  delete require.cache[require.resolve('../engine')];
  delete require.cache[require.resolve('../engine/storage')];
});

test('writeSnapshot then loadLatestSnapshot returns the entries', () => {
  const e = require('../engine');
  const entries = [{ repository: 'acme/x', pr_number: 1, title: 'hi' }];
  const { name } = e.writeSnapshot(entries);
  assert.match(name, e.SNAPSHOT_RE);
  assert.ok(e.listSnapshots().includes(name));
  assert.deepStrictEqual(e.loadLatestSnapshot(), entries);
});

test('loadLatestSnapshot always returns an array (malformed snapshot → [])', () => {
  const e = require('../engine');
  // Write a non-array snapshot file directly.
  const bad = path.join(e.DATA_DIR, '2099-01-01T00-00-00-000Z.json');
  fs.writeFileSync(bad, JSON.stringify({ not: 'an array' }));
  assert.ok(Array.isArray(e.loadLatestSnapshot()));
  assert.deepStrictEqual(e.loadLatestSnapshot(), []);
});

test('snapshotFilename matches SNAPSHOT_RE', () => {
  assert.match(engine.snapshotFilename(), engine.SNAPSHOT_RE);
});
