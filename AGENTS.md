# AGENTS.md — orientation for AI agents working on prtracker

Read this first. It exists so you **don't have to re-read the whole repo each session.**
If something here is wrong or stale, fix it in the same change.

## What prtracker is
A tool that tracks every **open pull request** across a GitHub org's configured repos and, for
each, shows an **AI-written summary**, **suggested review comments**, and a **diff viewer** with
inline AI help. The intelligence runs **token-first on the paid Anthropic API**, through a **Python
LangGraph** multi-agent layer — see **[`docs/agentic-layer.md`](docs/agentic-layer.md)**, the
authority for everything AI. (Historical note: prtracker was first sketched as a free Claude Code
extension shelling out to `claude -p` — that's dropped; it survives only in the legacy Node CLI.)

The plan and design live in **[`docs/`](docs/README.md)**; **[`docs/architecture.md`](docs/architecture.md)**
covers how the layers fit. **Phases 0–1 are done:** the mockup runs as a real Vite build (`web/`)
serving **real org PRs** from `GET /api/prs`. The backend is **migrating from Node to Python**
(`backend/`, FastAPI) — read + run paths at parity; the legacy Node `engine/`/`server/`/`prtracker.js`
still exist pending retirement. The diff viewer / per-file briefs / line insights still read mock data.
Next: Phase 2 (the Overview tab on real AI output) and standing up the agent layer.

## Map of the repo
| Path | What it is | Re-read when |
|---|---|---|
| `backend/prtracker/` | **The Python backend** (🔧 active). `storage.py` = config + snapshot I/O; `presenter.py` = pure snapshot→web-UI-shape mappers; `gh.py` = `gh` wrappers; `cli.py` = Typer CLI; `server/` = FastAPI. Stdlib-light; agent layer (`agents/`) is next. | touching backend |
| `backend/tests/` | pytest: storage / presenter / server. | changing the backend |
| `engine/`, `server/`, `prtracker.js`, `test/` | **Legacy Node** engine / service / CLI / tests — being retired once Python is at parity. | rarely |
| `web/` | The React cockpit (Vite). Ported from the mockup to ES modules. See `docs/architecture.md`. | doing UI work |
| `README.md` | User-facing CLI docs (legacy, **Spanish**). The snapshot model. | — |
| `package.json` / `backend/pyproject.toml` | Node web scripts (+ legacy) / the Python package (`uv`). | — |
| `prtracker Design System/` | The mockup + brand (the source the UI was ported from). See `docs/design-system-cheatsheet.md`. | doing UI work |
| `docs/` | **[architecture](docs/architecture.md)** · **[ai-features](docs/ai-features.md)** · **[agentic-layer](docs/agentic-layer.md)** (AI authority) · **[building-phases](docs/building-phases.md)** · **[design-system-cheatsheet](docs/design-system-cheatsheet.md)**. | planning / building anything |

## How the engine works
- **Subcommands** (`prtracker.cli`): `set-repos` (writes config), `run` (generates a snapshot),
  `view`, `clean`.
- **State lives in `~/prtracker/`** (outside the repo): `config.json` (`{owner, repos}`) +
  `<timestamp>.json` snapshots. The read/write helpers live in **`backend/prtracker/storage.py`**
  (shared by the CLI and the server). `PRTRACKER_HOME` overrides the dir (used by tests).
- **The caching brain:** each `run` compares against the previous snapshot by `repository#pr_number`.
  PRs are `new` / `updated` / `unchanged`. `head_oid` (commit SHA) is the immutability key — exploit
  it for all caching, including the agent layer's per-`head_oid` AI outputs.
- **AI fields are the agent layer's job, not the run's.** The Python `run` writes the full gh-sourced
  metadata (diffstat, checks, state) with `what_it_does` / `latest_changes` / `suggestions` left empty;
  the LangGraph layer fills them. (The legacy Node `prtracker.js` filled them inline via `claude -p`
  with Spanish prompts — not ported.)
- **PRs are FIFO-ordered** (oldest `created_at` first).

## Conventions & gotchas (the things that bite)
- **All AI goes through the LangGraph agent layer** (`backend/prtracker/agents/`, see
  [`docs/agentic-layer.md`](docs/agentic-layer.md)) — paid Anthropic API, multi-model, tiered by
  difficulty. Don't add ad-hoc `claude -p` spawns or direct SDK calls outside that layer.
- **Language: English everywhere — decided.** UI, all prompts, all generated content (summaries,
  suggestions, risks, explanations) are **English**. The legacy `prtracker.js` Spanish prompts are not
  ported.
- **Keep `storage.py` / `presenter.py` / `gh.py` stdlib-light.** Dependency-light is a value for the
  engine core; quarantine heavy deps (`langgraph`, `langchain-anthropic`) in `agents/`. Web (Vite/React)
  is where JS deps belong.
- **`presenter.py` output is a hard contract** — it must stay byte-identical to what the web consumes
  (`web/public/ds/data.js` is the schema). There's a parity check; don't drift the shape.
- **`~/prtracker/` is user data** — never delete snapshots except via `clean`'s "keep latest" rule.
  Node- and Python-written state are interchangeable; keep it that way.
- **The only write-to-GitHub path** (submitting reviews) doesn't exist yet and is the final phase —
  the one side-effecting feature; gate it behind explicit confirmation.

## Environment expectations
- `gh` (GitHub CLI) authenticated with `repo` + `read:org` scopes.
- **Python 3.12 + `uv`** for the backend. Node (for `web/` and the legacy service).
- `ANTHROPIC_API_KEY` for the agent layer (once it lands).

## Running & testing
```bash
# Backend (Python)
cd backend && uv sync
uv run uvicorn prtracker.server.app:app --port 8787   # API + serves web/dist
uv run pytest                                          # storage / presenter / server
# Web
npm --prefix web run dev      # Vite on :5173 (proxies /api → backend)
npm --prefix web run build    # → web/dist/
npm --prefix web test         # vitest
# Legacy Node backend (until retired): npm run server / npm test
```
Full detail (layout, build wiring, endpoints, data flow): **[`docs/architecture.md`](docs/architecture.md)**.

## Documentation MUST be kept up to date
This is a hard rule, not a nicety. **Every change to the backend, engine, or `web/` updates
[`docs/architecture.md`](docs/architecture.md) in the same change**, and anything that changes the
big picture updates this `AGENTS.md`. New endpoint / env var / module / renamed export / build-wiring
change / new test suite → reflect it in the docs as part of the work. Treat docs drifting from code
as a bug. When in doubt, it's doc-worthy. Forward-looking design goes in `docs/` (agentic-layer /
building-phases); durable facts about the running system go in `docs/architecture.md`.

## Working agreements
- Match the existing code's style (the Python backend is plain, commented, typed-lightly; the web app
  is the ported mockup — keep its conventions). Add tests beside the layer you change (backend →
  `backend/tests/`, web → `web/src/**`).
- The git default branch is `main`. Don't commit/push unless asked; branch first if you do.
</content>
