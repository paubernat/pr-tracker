/* prtracker UI kit — sample data.
 * Modeled on the real CLI output (lookiero/buying-recommendation#59) plus a
 * representative spread of PR types, states, authors and bots. */
window.PRT_DATA = {
  org: 'lookiero',
  run: { at: '2026-06-18 15:14', tokens: 18420, calls: 11, cost: '$0.21' },
  repos: [
    { name: 'buying-recommendation', open: 6 },
    { name: 'styling-engine', open: 3 },
    { name: 'web-checkout', open: 2 },
  ],
  prs: [
    {
      id: 59, repo: 'buying-recommendation', state: 'open',
      branch: 'renovate/google-auth-2.x-lockfile',
      title: 'Update dependency google-auth to v2.53.0',
      risks: [
        { level: 'warn', text: 'Raises the Python floor to 3.10 — any service or CI runner still on 3.8/3.9 could break.' },
        { level: 'warn', text: 'cryptography has no upper version bound; a future major could land unannounced.' },
        { level: 'info', text: '1 check still pending — the deploy image build.' },
      ],
      author: 'renovate[bot]', bot: true, created: '2026-05-23', age: '26d',
      base: 'main', adds: 38, dels: 41, files: 2,
      labels: ['dependencies'],
      summary: 'Bumps google-auth from 2.47.0 to 2.53.0 in poetry.lock. Replaces the rsa dependency with cryptography (>=38.0.3), now added as a direct dependency, and drops rsa from the lockfile. Also raises the minimum Python for google-auth from 3.8 to 3.10 and adjusts platform markers for cffi and pycparser.',
      suggestions: 'Verify the Python floor (>=3.8 → >=3.10 on google-auth) is compatible with the project runtime — it could break 3.8/3.9 environments. Since rsa is swapped for cryptography, confirm nothing imports rsa directly and that the native cryptography wheel builds in the deploy/CI image. As this only touches poetry.lock, run `poetry lock --check` to confirm the lock is in sync with pyproject.toml and that the test suite passes.',
      checks: { passed: 4, failed: 0, pending: 1 },
      inline: 2,
    },
    {
      id: 412, repo: 'buying-recommendation', state: 'open',
      branch: 'feat/size-affinity-v2',
      title: 'Add size-affinity scoring to the recommendation pipeline',
      risks: [
        { level: 'error', text: '1 check failing — unit tests on the empty-history scoring path.' },
        { level: 'warn', text: 'Feature-store client opens a connection per call; may exhaust connections under load.' },
        { level: 'info', text: 'Large change: +1,204 across 14 files — budget review time.' },
      ],
      author: 'Pau Soler', bot: false, created: '2026-06-16', age: '2d',
      base: 'main', adds: 1204, dels: 38, files: 14,
      labels: ['feature', 'ml'],
      summary: 'Introduces a size-affinity scorer that blends historical fit feedback with garment measurements, exposed as a new stage in the ranking pipeline. Adds a feature store client, a scoring module, and wires the stage behind a config flag (SIZE_AFFINITY_ENABLED).',
      suggestions: 'The new feature-store client opens a connection per call — consider a pooled/singleton client to avoid exhausting connections under load. The scoring weights are hard-coded in scorer.py; pull them into config so they can be tuned without a deploy. Add a unit test covering the empty-history path, which currently falls through to a default score of 0.0 and may rank items unexpectedly.',
      checks: { passed: 6, failed: 1, pending: 0 },
      inline: 4,
    },
    {
      id: 388, repo: 'styling-engine', state: 'draft',
      branch: 'spike/outfit-graph',
      title: 'Spike: outfit compatibility graph',
      risks: [
        { level: 'info', text: 'Draft / spike — no tests, hard-coded sample data. Not for merge yet.' },
        { level: 'warn', text: 'In-memory adjacency dict will not scale past a few thousand SKUs.' },
      ],
      author: 'Ana Ruiz', bot: false, created: '2026-06-12', age: '6d',
      base: 'main', adds: 642, dels: 4, files: 9,
      labels: ['spike'],
      summary: 'Early exploration of representing outfit compatibility as a weighted graph, with edges learned from co-purchase data. Not production-ready — no tests, hard-coded sample data.',
      suggestions: 'This is a spike, so the bar is lower, but before promoting it: extract the graph-build step from the notebook into a module, and replace the in-memory adjacency dict with a sparse matrix — the dense version will not scale past a few thousand SKUs.',
      checks: { passed: 0, failed: 0, pending: 0 },
      inline: 0,
    },
    {
      id: 274, repo: 'web-checkout', state: 'open',
      branch: 'fix/tax-rounding',
      title: 'Fix tax rounding on multi-item baskets',
      risks: [
        { level: 'warn', text: 'No regression test yet for the exact 3-item basket from the bug report.' },
        { level: 'info', text: 'Currency still uses float here — consider Decimal to avoid the next surprise.' },
      ],
      author: 'Lee Park', bot: false, created: '2026-06-17', age: '1d',
      base: 'main', adds: 56, dels: 23, files: 3,
      labels: ['bug'],
      summary: 'Corrects a rounding error where per-line tax was rounded before summing, causing totals to drift by a cent on baskets with 3+ items. Switches to summing exact values then rounding once.',
      suggestions: 'Good fix. Add a regression test with the exact basket from the bug report (3 items, 21% VAT). Consider using Decimal rather than float for currency throughout this module to prevent the next rounding surprise.',
      checks: { passed: 5, failed: 0, pending: 0 },
      inline: 1,
    },
    {
      id: 401, repo: 'styling-engine', state: 'open',
      branch: 'renovate/pin-numpy',
      title: 'Pin numpy to <2.0 for scorer compatibility',
      risks: [
        { level: 'info', text: 'Temporary pin — add a TODO linking the migration ticket so it does not stick.' },
      ],
      author: 'renovate[bot]', bot: true, created: '2026-06-15', age: '3d',
      base: 'main', adds: 4, dels: 2, files: 1,
      labels: ['dependencies'],
      summary: 'Pins numpy below 2.0 because the scoring module relies on np.float_, removed in numpy 2.0. A stop-gap until the module is migrated.',
      suggestions: 'Fine as a temporary pin, but leave a TODO linking the migration ticket so it does not become permanent. numpy 2.x has real performance wins for the scorer.',
      checks: { passed: 3, failed: 0, pending: 0 },
      inline: 0,
    },
    {
      id: 270, repo: 'web-checkout', state: 'merged',
      branch: 'chore/upgrade-vite-5',
      title: 'Upgrade Vite to 5.x',
      risks: [
        { level: 'info', text: 'Already merged — open for reference only.' },
      ],
      author: 'Mira Okonkwo', bot: false, created: '2026-06-09', age: '9d',
      base: 'main', adds: 312, dels: 410, files: 6,
      labels: ['chore'],
      summary: 'Upgrades the checkout front-end to Vite 5, updates the build config and drops two now-redundant plugins.',
      suggestions: 'Clean upgrade. Double-check the legacy-browser build target still emits the expected polyfills after the plugin removal.',
      checks: { passed: 7, failed: 0, pending: 0 },
      inline: 0,
    },
  ],
};

/* Diff for PR #59 — the example PR. Per file: level-keyed summary, the changed
 * hunks (minimal display), the full file (all-code display), and analyze notes. */
window.PRT_DIFF = {
  files: [
    {
      path: 'poetry.lock', lang: 'toml', adds: 36, dels: 39,
      summary: {
        low: 'This file pins the exact version of every library the project uses. The change updates Google\u2019s auth library to a newer version, swaps one security helper (rsa) for another (cryptography), and bumps the Python version it needs.',
        mid: 'Regenerated lockfile for the google-auth bump. The google-auth entry moves 2.47.0 \u2192 2.53.0 and its Python floor rises to >=3.10; the rsa dependency is dropped and cryptography (>=38.0.3) is pinned as a direct dependency. Platform markers for cffi and pycparser are refreshed.',
        high: 'Lockfile regen for google-auth 2.47\u219252.53: requires-python floor \u2192 >=3.10, rsa removed, cryptography>=38.0.3 promoted to a direct dependency, cffi/pycparser platform markers refreshed. Pure lock delta \u2014 reconcile with pyproject and re-run `poetry lock --check`.',
      },
      hunks: [
        { header: '@@ -1183,9 +1183,8 @@ name = "google-auth"', lines: [
          { t: 'ctx', n1: 1183, n2: 1183, c: '[[package]]' },
          { t: 'del', n1: 1184, c: 'name = "google-auth"' },
          { t: 'del', n1: 1185, c: 'version = "2.47.0"' },
          { t: 'add', n2: 1184, c: 'name = "google-auth"' },
          { t: 'add', n2: 1185, c: 'version = "2.53.0"' },
          { t: 'ctx', n1: 1186, n2: 1186, c: 'description = "Google Authentication Library"' },
          { t: 'del', n1: 1187, c: 'python-versions = ">=3.8"' },
          { t: 'add', n2: 1187, c: 'python-versions = ">=3.10"' },
        ]},
        { header: '@@ -1201,11 +1200,12 @@ [package.dependencies]', lines: [
          { t: 'ctx', n1: 1201, n2: 1200, c: '[package.dependencies]' },
          { t: 'ctx', n1: 1202, n2: 1201, c: 'cachetools = ">=2.0.0,<6.0"' },
          { t: 'del', n1: 1203, c: 'rsa = ">=3.1.4,<5"' },
          { t: 'add', n2: 1202, c: 'cryptography = ">=38.0.3"', flagged: true },
          { t: 'ctx', n1: 1204, n2: 1203, c: 'pyasn1-modules = ">=0.2.1"' },
        ]},
      ],
      full: [
        { t: 'ctx', n2: 1178, c: '[[package]]' },
        { t: 'ctx', n2: 1179, c: 'name = "cachetools"' },
        { t: 'ctx', n2: 1180, c: 'version = "5.3.3"' },
        { t: 'ctx', n2: 1181, c: 'description = "Extensible memoizing collections and decorators"' },
        { t: 'ctx', n2: 1182, c: 'optional = false' },
        { t: 'ctx', n2: 1183, c: '' },
        { t: 'ctx', n2: 1184, c: '[[package]]' },
        { t: 'del', n1: 1185, c: 'name = "google-auth"' },
        { t: 'del', n1: 1186, c: 'version = "2.47.0"' },
        { t: 'add', n2: 1185, c: 'name = "google-auth"' },
        { t: 'add', n2: 1186, c: 'version = "2.53.0"' },
        { t: 'ctx', n2: 1187, c: 'description = "Google Authentication Library"' },
        { t: 'ctx', n2: 1188, c: 'optional = false' },
        { t: 'del', n1: 1189, c: 'python-versions = ">=3.8"' },
        { t: 'add', n2: 1189, c: 'python-versions = ">=3.10"' },
        { t: 'ctx', n2: 1190, c: '' },
        { t: 'ctx', n2: 1191, c: '[package.dependencies]' },
        { t: 'ctx', n2: 1192, c: 'cachetools = ">=2.0.0,<6.0"' },
        { t: 'del', n1: 1193, c: 'rsa = ">=3.1.4,<5"' },
        { t: 'add', n2: 1193, c: 'cryptography = ">=38.0.3"', flagged: true },
        { t: 'ctx', n2: 1194, c: 'pyasn1-modules = ">=0.2.1"' },
        { t: 'ctx', n2: 1195, c: 'six = ">=1.9.0"' },
        { t: 'ctx', n2: 1196, c: '' },
        { t: 'ctx', n2: 1197, c: '[package.extras]' },
        { t: 'ctx', n2: 1198, c: 'aiohttp = ["aiohttp (>=3.6.2,<4.0.0)", "requests (>=2.20.0,<3.0.0)"]' },
        { t: 'ctx', n2: 1199, c: 'pyopenssl = ["pyopenssl (>=20.0.0)", "cryptography (>=38.0.3)"]' },
      ],
      analysis: [
        { key: 'cryptography = ">=38.0.3"', text: 'Unbounded upper version range — a future cryptography major could land unannounced. Pin a ceiling you test against.', suggestion: 'cryptography = ">=38.0.3,<43"' },
        { key: 'python-versions = ">=3.10"', text: 'Python floor rises 3.8 → 3.10. Confirm no service or CI runner in the org still targets 3.8/3.9 before merging.' },
      ],
    },
    {
      path: 'pyproject.toml', lang: 'toml', adds: 2, dels: 2,
      summary: {
        low: 'This is the project\u2019s shopping list of libraries. It asks for a newer Google auth library and adds the security library it now depends on.',
        mid: 'Mirrors the lockfile change in the project manifest: bumps the google-auth caret range and adds cryptography as an explicit dependency so the lock and manifest stay in sync.',
        high: 'Manifest delta mirroring the lock: google-auth caret \u2192 ^2.53.0, cryptography added as an explicit dep to keep lock/manifest coherent. No constraint conflicts introduced.',
      },
      hunks: [
        { header: '@@ -24,7 +24,7 @@ [tool.poetry.dependencies]', lines: [
          { t: 'ctx', n1: 24, n2: 24, c: 'python = "^3.10"' },
          { t: 'del', n1: 25, c: 'google-auth = "^2.47.0"' },
          { t: 'add', n2: 25, c: 'google-auth = "^2.53.0"' },
          { t: 'add', n2: 26, c: 'cryptography = "^38.0.3"' },
          { t: 'ctx', n1: 26, n2: 27, c: 'pydantic = "^2.6"' },
        ]},
      ],
      full: [
        { t: 'ctx', n2: 18, c: '[tool.poetry]' },
        { t: 'ctx', n2: 19, c: 'name = "buying-recommendation"' },
        { t: 'ctx', n2: 20, c: 'version = "3.4.0"' },
        { t: 'ctx', n2: 21, c: '' },
        { t: 'ctx', n2: 22, c: '[tool.poetry.dependencies]' },
        { t: 'ctx', n2: 23, c: 'python = "^3.10"' },
        { t: 'del', n1: 24, c: 'google-auth = "^2.47.0"' },
        { t: 'add', n2: 24, c: 'google-auth = "^2.53.0"' },
        { t: 'add', n2: 25, c: 'cryptography = "^38.0.3"' },
        { t: 'ctx', n2: 26, c: 'pydantic = "^2.6"' },
        { t: 'ctx', n2: 27, c: 'fastapi = "^0.110"' },
        { t: 'ctx', n2: 28, c: 'numpy = "^1.26"' },
        { t: 'ctx', n2: 29, c: '' },
        { t: 'ctx', n2: 30, c: '[tool.poetry.group.dev.dependencies]' },
        { t: 'ctx', n2: 31, c: 'pytest = "^8.1"' },
        { t: 'ctx', n2: 32, c: 'ruff = "^0.3"' },
      ],
      analysis: [
        { key: 'google-auth = "^2.53.0"', text: 'Caret range matches the lock. Add `poetry lock --check` to CI so a future manual edit can\u2019t drift the two apart.' },
      ],
    },
  ],
};

/* Canned "Ask Claude about this line" insights, keyed by trimmed line content.
 * answer/refine are keyed by knowledge level (low | mid | high) so the
 * knowledge control changes how technical the reply is. */
window.PRT_INSIGHTS = {
  'cryptography = ">=38.0.3"': {
    answer: {
      low: 'This swaps one security helper for another. The new one is usually built during install, so just make sure your setup can install it without errors. Leaving the version open-ended (no upper limit) means a future update could change things unexpectedly — safer to set a ceiling.',
      mid: 'This replaces the old rsa dependency. cryptography ships native wheels, so confirm the build image can install it — and that no module still does `import rsa`. The lower bound is fine, but an unbounded upper range can pull a future breaking major.',
      high: 'rsa→cryptography swap. cryptography ships native (Rust/C) wheels — verify manylinux/musllinux coverage for your deploy arch, else you fall back to a source build needing a Rust toolchain. Audit for residual `import rsa`. Unbounded upper bound risks an ABI/semver-major break; cap it.',
    },
    suggestion: 'cryptography = ">=38.0.3,<43"',
    refine: {
      low: 'If you want to play it safe, set the version range to match what you have already tested, and add a short note saying why.',
      mid: 'If you want to be stricter, pin to the range you actually test against in CI rather than the latest published major. Document the rationale in a comment.',
      high: 'Constrain to the CI-validated range; encode the ceiling rationale inline so the next bump has context. Consider renovate grouping so cryptography and pyca transitive deps move together.',
    },
  },
  'python-versions = ">=3.10"': {
    answer: {
      low: 'This says the library now needs Python 3.10 or newer. If anything you run still uses an older Python (3.8 or 3.9), it could stop working. Worth checking what version your servers use.',
      mid: 'google-auth raises its Python floor from 3.8 to 3.10. If any service or CI runner in this org still builds on 3.8/3.9, this transitively breaks them. Check your deploy base images and the `python` constraint in pyproject.toml.',
      high: 'google-auth bumps requires-python to >=3.10. Transitive constraint break for any 3.8/3.9 consumer in the graph. Reconcile against your base-image matrix and the project `python` caret; expect resolver failures downstream if a sibling service still targets 3.9.',
    },
    suggestion: null,
    refine: {
      low: 'A safe approach: move the servers to a newer Python first in a separate step, then do this update.',
      mid: 'Gate this behind a CI matrix that includes your lowest supported runtime, and bump base images first in a separate PR so the failure surface is isolated.',
      high: 'Stage it: land base-image/runtime bumps independently, run the full matrix incl. the floor, then merge this so a regression localizes cleanly.',
    },
  },
  'version = "2.53.0"': {
    answer: {
      low: 'The library is moving up several versions. The main real change for you is the security-helper swap mentioned elsewhere; the rest is mostly fixes.',
      mid: 'Six minor versions of google-auth (2.47 → 2.53). The headline change for you is the rsa → cryptography swap; the rest is bug fixes and typing improvements. No API you call appears to have changed signature.',
      high: '2.47→2.53. Material change is the crypto backend swap; remainder is bugfix/typing. No public signature drift on the credential paths this service uses — refresh/with_scopes unchanged.',
    },
    suggestion: null,
  },
  'google-auth = "^2.53.0"': {
    answer: {
      low: 'This updates which version of the library the project asks for, matching the locked version. As long as the related security library is added too (it is, just below), this is consistent.',
      mid: 'The caret range allows any 2.x ≥ 2.53. That matches the lockfile, so `poetry lock --check` should pass. Just make sure cryptography is added in the same commit (it is, below) or the lock will drift.',
      high: 'Caret pins to >=2.53,<3. Consistent with the lock; `poetry lock --check` should be clean provided cryptography lands atomically (it does). No resolver ambiguity introduced.',
    },
    suggestion: null,
  },
};

/* Deep analysis — a thorough, cross-file pass (the "deep clean").
 * Goes beyond per-line notes: tests, CI, rollout, cross-service impact. */
window.PRT_DEEP = [
  { file: 'poetry.lock', severity: 'warn', text: 'cryptography pulls a native (Rust/C) build. Pin a tested upper bound and cache the wheel in CI, or cold builds will slow the pipeline and a future major could break the image.', suggestion: 'cryptography = ">=38.0.3,<43"' },
  { file: 'pyproject.toml', severity: 'warn', text: 'No drift guard between lock and manifest. Add `poetry lock --check` to CI so a manual edit to either file fails fast instead of shipping a desynced dependency set.' },
  { file: '—', severity: 'error', text: 'No test exercises the auth path in this PR. The rsa → cryptography swap is only caught at runtime today — add a smoke test that builds default credentials and signs a token.' },
  { file: '—', severity: 'warn', text: 'Runtime floor moved to 3.10. Audit the deploy base image and every sibling service that imports this package before merge; a 3.9 consumer will fail to resolve.' },
  { file: '—', severity: 'info', text: 'Group future google-auth + pyca bumps with renovate so transitive crypto dependencies move together and get tested in one matrix run.' },
];

