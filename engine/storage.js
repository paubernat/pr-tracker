'use strict';

/*
 * engine/storage.js — the "dumb", pure part of prtracker: config + snapshot I/O.
 *
 * Extracted from prtracker.js so both the CLI (prtracker.js) and the HTTP service
 * (server/) read/write the same ~/prtracker state through one module.
 * No `gh`, no `claude`, no HTTP here — just the filesystem state model.
 *
 * State lives in ~/prtracker/ (outside the repo):
 *   config.json        { owner, repos }
 *   <timestamp>.json   snapshots written by `prtracker run`
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const DEFAULT_OWNER = 'lookiero';
// State dir. Defaults to ~/prtracker; PRTRACKER_HOME overrides it (used by tests
// for a hermetic temp dir, and handy for pointing at an alternate state location).
const BASE_DIR = process.env.PRTRACKER_HOME || path.join(os.homedir(), 'prtracker');
const CONFIG_PATH = path.join(BASE_DIR, 'config.json');
const DATA_DIR = BASE_DIR; // snapshots <ts>.json live here too

// Snapshot filenames: 2026-06-18T14-30-00-123Z.json (ISO with : and . replaced by -).
const SNAPSHOT_RE = /^\d{4}-\d{2}-\d{2}T[\d-]+Z?\.json$/;

// Persistent config: { owner, repos }. Defaults to DEFAULT_OWNER and no repos.
function loadConfig() {
  try {
    const c = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    return {
      owner: c.owner || DEFAULT_OWNER,
      repos: Array.isArray(c.repos) ? c.repos : [],
    };
  } catch {
    return { owner: DEFAULT_OWNER, repos: [] };
  }
}

function saveConfig(cfg) {
  ensureDataDir();
  const next = { owner: cfg.owner || DEFAULT_OWNER, repos: Array.isArray(cfg.repos) ? cfg.repos : [] };
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(next, null, 2) + '\n');
  return next;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function listSnapshots() {
  if (!fs.existsSync(DATA_DIR)) return [];
  return fs
    .readdirSync(DATA_DIR)
    .filter((f) => SNAPSHOT_RE.test(f))
    .sort(); // lexicographic == chronological, given the ISO format
}

function latestSnapshotPath() {
  const all = listSnapshots();
  if (!all.length) return null;
  return path.join(DATA_DIR, all[all.length - 1]);
}

// A snapshot is a bare array of entries. Anything else (a malformed file, or a
// pre-1.0 wrapped `{generated_at,...,prs:[]}` snapshot) reads as empty — the old
// format is intentionally not supported. Returning [] keeps callers crash-safe.
function loadSnapshot(file) {
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Convenience for the service: the entries of the most recent snapshot, or [].
// Always returns an array (a malformed/non-array snapshot yields []).
function loadLatestSnapshot() {
  const p = latestSnapshotPath();
  const out = p ? loadSnapshot(p) : [];
  return Array.isArray(out) ? out : [];
}

function snapshotFilename() {
  return new Date().toISOString().replace(/[:.]/g, '-') + '.json';
}

function writeSnapshot(entries) {
  ensureDataDir();
  const name = snapshotFilename();
  const outPath = path.join(DATA_DIR, name);
  fs.writeFileSync(outPath, JSON.stringify(entries, null, 2) + '\n');
  return { name, path: outPath };
}

module.exports = {
  DEFAULT_OWNER,
  BASE_DIR,
  CONFIG_PATH,
  DATA_DIR,
  SNAPSHOT_RE,
  loadConfig,
  saveConfig,
  ensureDataDir,
  listSnapshots,
  latestSnapshotPath,
  loadSnapshot,
  loadLatestSnapshot,
  snapshotFilename,
  writeSnapshot,
};
