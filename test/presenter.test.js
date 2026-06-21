'use strict';

/* Tests for engine/presenter.js — the pure snapshot → web-UI-shape mappers.
 * No I/O, so these are fast and hermetic. */

const test = require('node:test');
const assert = require('node:assert');

const {
  isBot, shortRepo, relativeAge, checksFromRollup, stateOf,
  toClientPR, toClientPayload,
} = require('../engine/presenter');

test('isBot detects the [bot] suffix', () => {
  assert.strictEqual(isBot('renovate[bot]'), true);
  assert.strictEqual(isBot('github-actions[bot]'), true);
  assert.strictEqual(isBot('Pau Soler'), false);
  assert.strictEqual(isBot(''), false);
  assert.strictEqual(isBot(undefined), false);
});

test('shortRepo strips the owner', () => {
  assert.strictEqual(shortRepo('lookiero/buying-recommendation'), 'buying-recommendation');
  assert.strictEqual(shortRepo('buying-recommendation'), 'buying-recommendation');
  assert.strictEqual(shortRepo(''), '');
});

test('relativeAge yields compact day strings', () => {
  const now = '2026-06-19T00:00:00Z';
  assert.strictEqual(relativeAge('2026-06-19T00:00:00Z', now), 'today');
  assert.strictEqual(relativeAge('2026-06-18T00:00:00Z', now), '1d');
  assert.strictEqual(relativeAge('2026-05-24T00:00:00Z', now), '26d');
  assert.strictEqual(relativeAge('not-a-date', now), '');
});

test('checksFromRollup handles check-runs and status contexts', () => {
  const rollup = [
    { status: 'COMPLETED', conclusion: 'SUCCESS' },   // passed
    { status: 'COMPLETED', conclusion: 'NEUTRAL' },    // passed (benign)
    { status: 'COMPLETED', conclusion: 'FAILURE' },    // failed
    { status: 'IN_PROGRESS' },                          // pending
    { state: 'PENDING' },                               // pending (status context)
    { state: 'SUCCESS' },                               // passed (status context)
  ];
  assert.deepStrictEqual(checksFromRollup(rollup), { passed: 3, failed: 1, pending: 2 });
  assert.deepStrictEqual(checksFromRollup(null), { passed: 0, failed: 0, pending: 0 });
});

test('stateOf falls back to open/draft when no explicit state', () => {
  assert.strictEqual(stateOf({ is_draft: true }), 'draft');
  assert.strictEqual(stateOf({ is_draft: false }), 'open');
  assert.strictEqual(stateOf({ state: 'merged' }), 'merged');
});

test('toClientPR maps a snapshot entry to the UI shape', () => {
  const entry = {
    repository: 'lookiero/buying-recommendation', pr_number: 59,
    title: 'Update google-auth', author: 'renovate[bot]',
    branch: 'renovate/x', base: 'main', url: 'https://gh/59',
    created_at: '2026-05-24T00:00:00Z', is_draft: false,
    additions: 38, deletions: 41, changed_files: 2,
    checks: { passed: 4, failed: 0, pending: 1 },
    what_it_does: 'Bumps google-auth.', suggestions: 'Check the Python floor.',
    head_oid: 'abc123', status: 'updated',
  };
  const pr = toClientPR(entry, '2026-06-19T00:00:00Z');
  assert.strictEqual(pr.id, 59);
  assert.strictEqual(pr.repo, 'buying-recommendation');
  assert.strictEqual(pr.state, 'open');
  assert.strictEqual(pr.bot, true);
  assert.strictEqual(pr.age, '26d');
  assert.strictEqual(pr.adds, 38);
  assert.strictEqual(pr.dels, 41);
  assert.strictEqual(pr.files, 2);
  assert.strictEqual(pr.summary, 'Bumps google-auth.');
  assert.deepStrictEqual(pr.checks, { passed: 4, failed: 0, pending: 1 });
  assert.deepStrictEqual(pr.risks, []);   // Phase 2 fills this
});

test('toClientPR defaults missing fields safely', () => {
  const pr = toClientPR({ pr_number: 1 }, '2026-06-19T00:00:00Z');
  assert.strictEqual(pr.adds, 0);
  assert.strictEqual(pr.base, 'main');
  assert.deepStrictEqual(pr.checks, { passed: 0, failed: 0, pending: 0 });
});

test('toClientPayload builds org/run/repos/prs with run.calls = new+updated', () => {
  const entries = [
    { repository: 'lookiero/a', pr_number: 1, status: 'new' },
    { repository: 'lookiero/a', pr_number: 2, status: 'unchanged' },
    { repository: 'lookiero/b', pr_number: 3, status: 'updated' },
  ];
  const payload = toClientPayload(entries, '2026-06-19T00:00:00Z', { org: 'lookiero', runAt: '2026-06-19T09:00:00Z' });
  assert.strictEqual(payload.org, 'lookiero');
  assert.strictEqual(payload.run.calls, 2);          // new + updated, not unchanged
  assert.strictEqual(payload.run.at, '2026-06-19T09:00:00Z');
  assert.strictEqual(payload.prs.length, 3);
  assert.deepStrictEqual(payload.repos, [{ name: 'a', open: 2 }, { name: 'b', open: 1 }]);
});

test('toClientPayload tolerates a non-array', () => {
  const payload = toClientPayload(null, '2026-06-19T00:00:00Z', {});
  assert.deepStrictEqual(payload.prs, []);
  assert.deepStrictEqual(payload.repos, []);
});
