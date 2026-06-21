# Architecture

The layers of the prtracker app and how they fit together. This doc marks **what exists today**
against the **target**, because the backend is mid-migration from Node to Python.

```
  web/ (React, Vite)  ──HTTP /api──▶  backend (Python, FastAPI)  ──▶  engine (gh + snapshots + state)
  the cockpit UI                      /api/* + the agent layer          the "dumb" library
                                              │
                                              └──▶ LangGraph agent layer ──▶ Anthropic API   (target)
```

> **Status (2026-06):** the **web** layer is real and stable. The **backend** is being ported from a
> zero-dep Node service to **Python/FastAPI**; the Python read + run paths are at parity and the
> legacy Node `engine/`/`server/`/`prtracker.js` still exist until parity is confirmed and they're
> removed. The **LangGraph agent layer** ([agentic-layer.md](agentic-layer.md)) is the next big build —
> not yet wired in. Markers below: ✅ exists · 🔧 in progress · 🎯 target.

| Path | Role | State |
|---|---|---|
| `web/` | the React cockpit (Vite) | ✅ |
| `backend/prtracker/` | Python engine + FastAPI service + (later) agent layer | 🔧 |
| `engine/`, `server/`, `prtracker.js` | legacy Node engine / service / CLI | ✅ (to be retired) |
| `backend/prtracker/agents/` | the LangGraph agent layer | 🎯 |

---

## Engine — the "dumb" library

The importable engine: list/compare/read-write state, plus the `gh` glue. No HTTP, no AI here.
**Python** (`backend/prtracker/`, stdlib only — kept dependency-light on purpose; the heavy deps live
in the agent layer):

- **`storage.py`** ✅ — config + snapshot I/O against `~/prtracker/`. Single source of truth for the
  state model, shared by the CLI and the service. `load_config` / `save_config` / `list_snapshots` /
  `latest_snapshot_path` / `load_snapshot` / `load_latest_snapshot` (always a list) / `write_snapshot`
  / `snapshot_filename` + the path helpers (`base_dir` / `config_path` / `data_dir`). The path helpers
  read **`PRTRACKER_HOME`** on every call (overrides `~/prtracker`; tests use a temp dir).
- **`presenter.py`** ✅ — **pure** mappers from a snapshot entry to the **web UI shape** (the
  `window.PRT_DATA` contract in `web/public/ds/data.js`). `to_client_pr(entry, now)` maps one PR;
  `to_client_payload(entries, now, {org, runAt})` returns `{org, run, repos, prs}`. Helpers: `is_bot`,
  `short_repo`, `relative_age`, `checks_from_rollup`, `state_of`. Output is **byte-identical** to the
  legacy Node presenter (verified) so the web app is untouched.
- **`gh.py`** ✅ — thin `gh` CLI wrappers: `search_open_prs`, `pr_view`, `pr_diff`, `compare`,
  `check_auth`. The backend shells out to `gh` (auth via `repo` + `read:org` scopes — no token path of
  our own).
- **`cli.py`** ✅ — the Typer CLI: `run` / `view` / `set-repos` / `clean`. `run` writes the full
  gh-sourced snapshot; the AI fields (`what_it_does` / `latest_changes` / `suggestions`) are left empty
  — they're produced by the agent layer, not the run.

**Legacy:** `engine/storage.js` + `engine/presenter.js` + `engine/index.js` (CommonJS) and
`prtracker.js` (Node CLI, **Spanish** `claude -p` prompts) still exist; the Python port replaces them.
The Spanish prompts are **not** ported — English everywhere, and AI moves to the agent layer.

## Backend service

**Target/🔧 — `backend/prtracker/server/` (FastAPI):** `create_app()` builds the app; `app.py` exposes
it as `prtracker.server.app:app` for uvicorn. Endpoints:

- `GET /api/health` → `{ ok, phase, name }`
- `GET /api/prs` → the latest snapshot **mapped to the web UI shape** via `to_client_payload`:
  `{ org, run:{at,calls,cost}, repos:[{name,open}], prs:[…] }` (empty `prs` until a run exists).
  `run.at` = the latest snapshot's mtime; `run.calls` = PRs that produced AI output last run; `cost` is
  `null` for now.
- `POST /api/run` → kicks `python -m prtracker run` as a detached background process and returns
  `202 { started: true }`; the client polls `GET /api/prs`.
- **Static:** serves `web/dist/` (SPA fallback to `index.html`); `503 { error: "web_not_built" }` when
  it's missing. Unknown `/api/*` → `404 { error: "not_found" }`.

These shapes and status codes are kept **byte-for-byte** with the legacy Node server, so the web app
needs no changes. Later phases add the `/api/ai/*` family, all routed through the agent layer.

**Legacy:** `server/index.js` (zero-dep Node `http`, same contract) — retired once Python is at parity.

In **dev** the front-end runs on the Vite dev server and proxies `/api` → the backend. In **prod** the
backend serves both the built app and the API on one port.

## web/

The React cockpit, ported from the design-system mockup (`prtracker Design System/ui_kits/prtracker/`)
into a real **Vite** build. The Phase-0 transformation was dropping Babel-in-the-browser.

**How it's wired (deliberately not the usual React setup):**
- React, ReactDOM, lucide, and the **design-system bundle** (`_ds_bundle.js`) load as **classic
  `<script>` globals** in `index.html`, in that order (the DS bundle references a bare global `React`,
  so React must load first). The bundle attaches its primitives to `window.PrtrackerDesignSystem_2268ce`.
- Vite compiles our `.jsx` with the **classic** esbuild transform (`jsx: 'transform'`, factory
  `React.createElement`, fragment `React.Fragment`) — see `web/vite.config.js`. So our JSX targets the
  **global** React; we do **not** install `react`/`react-dom` as deps, and there's no
  `@vitejs/plugin-react`.
- The DS assets are copied into `web/public/ds/` (`_ds_bundle.js`, `styles.css`, `tokens/`, the mock
  `data.js`) and referenced as `/ds/...`.

**Source layout (`web/src/`):**
- `main.jsx` — entry; reads global `window.ReactDOM`, mounts `<App/>`, imports `app.css`.
- `App.jsx` — root; **fetches `GET /api/prs`** on mount (loading / empty / error states; error falls
  back to mock `window.PRT_DATA` so the UI still renders with no server).
- `app.css` — the mockup's `<style>` block verbatim; uses CSS vars from the DS tokens (`/ds/styles.css`).
- `components/` — `ui.jsx` (shared helpers), `AppShell.jsx` (`TopBar`), `PRRail.jsx`, `Stages.jsx`
  (`Stepper`/`OverviewStage`/`ReviewStage`), `DiffCenter.jsx` (the diff viewer), `tweaks-panel.jsx`.

The rail + header show real org PRs. The diff viewer, per-file briefs, and line insights still read
mock `window.PRT_DIFF` / `PRT_INSIGHTS` / `PRT_DEEP` — those become real in Phase 3.

## Agent layer 🎯

The LangGraph multi-agent system that does all AI work — `backend/prtracker/agents/`. Full design in
**[agentic-layer.md](agentic-layer.md)**; the features it backs are in **[ai-features.md](ai-features.md)**.
Quarantine its heavy deps (`langgraph`, `langchain-anthropic`) there — the engine stays stdlib-light.

---

## State model & data contract (don't break these)

- **State lives in `~/prtracker/`** (outside the repo): `config.json` (`{owner, repos}`) +
  `<timestamp>.json` snapshots. `PRTRACKER_HOME` overrides the dir. Node- and Python-written state are
  **interchangeable** (same files, same filename format) — that's what makes the migration safe.
- **Snapshot format:** a snapshot is a **bare JSON array** of entries. A pre-1.0 wrapped format is
  intentionally unsupported — anything that isn't an array reads as `[]`. Each entry carries the
  Phase-1 metadata the UI needs (`base`, `is_draft`, `additions`, `deletions`, `changed_files`,
  `checks`) plus the AI fields (filled by the agent layer).
- **`head_oid`** (commit SHA) is the immutability / caching key the whole system leans on.
- **`web/public/ds/data.js` is the data-shape contract** the backend must match; the presenter is the
  code that enforces it. Treat `data.js` as the schema.

## Running & testing

**Python backend (🔧 current):**
```bash
cd backend
uv sync                                            # install deps
uv run uvicorn prtracker.server.app:app --port 8787   # API + serves web/dist
uv run pytest                                       # storage / presenter / server tests
uv run prtracker run                                # CLI: write a snapshot
```
Dev front-end: `npm --prefix web run dev` (Vite on :5173, proxies `/api` → the backend port).
Build: `npm --prefix web run build` → `web/dist/`. Web tests: `npm --prefix web test` (Vitest + jsdom).

**Legacy Node backend (until retired):** `npm run server` / `npm test`.

---

## ⚠️ Keep this doc current

**Any change to the backend, engine, or web updates this file in the same change.** New endpoint, new
env var, new module, renamed export, changed build wiring, new test suite → reflect it here. Docs
drifting from code is a bug. Forward-looking design goes in [agentic-layer.md](agentic-layer.md) /
[building-phases.md](building-phases.md); durable facts about the running system go here.
