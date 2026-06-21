# Building Phases

The milestone-by-milestone plan from **what exists today** to the full desktop app. Each phase is
independently shippable — you always have a working thing. *What* each AI feature is lives in
[ai-features.md](ai-features.md); *how* the agent layer is built lives in
[agentic-layer.md](agentic-layer.md) §12; *where it all runs* is [architecture.md](architecture.md).

> **Product sequence (canonical, user's order):**
> 1. Sidebar (connect it) · 2. Summary tab (Overview) · 3. Local file summaries + Explain ·
> 4. Discuss · 5. Deep analysis · then Integration.
>
> **Two things the sequence implies:**
> - **The diff viewer is a prerequisite for Phase 3** — "local summaries" and "Explain" act on
>   files/selections in the diff, so the structured-diff parser + viewer ship as part of Phase 3.
> - **Submitting reviews to GitHub** (Stage 3 write-back) is in the final Integration phase, and
>   optional — it's the one side-effecting feature.

---

## Phase 0 — Scaffold ✅ DONE
- [x] Repo layout: engine (storage/config), a service, and `web/` (Vite). DS `styles.css` +
  `_ds_bundle.js` + tokens served from `/ds/`; the mockup's `<style>` → `web/src/app.css`.
- [x] Ported `ui / AppShell / PRRail / Stages / DiffCenter / tweaks-panel` + `App` to ES modules
  (dropped Babel-in-browser; classic JSX against global React). Still on mock `data.js`.
- [x] Minimal service: `/api/health`, `/api/prs` (real snapshot read), serves `web/dist`.
- [x] Tests for engine + service; web ESM-wiring smoke test.

## Phase 1 — Sidebar, connected ✅ DONE
The PR rail shows your real org PRs.
- [x] Enrich each snapshot entry with what the rail shows: `state`/`isDraft`, diffstat
  (`additions/deletions/changed_files`), `checks` (gh `statusCheckRollup`), `base`, `author`/`bot`,
  `age`, `repo`, `branch` — all from `gh`, no AI calls. Mapping lives in the presenter.
- [x] `GET /api/prs` (latest snapshot → UI shape) + `POST /api/run` (kicks a background run; `202`).
- [x] `PRRail` + `App.jsx` read from `/api/prs` instead of `window.PRT_DATA`; loading / empty / error
  states; scope filter + selection wired.
- **Shipped:** real org PRs in the sidebar (verified on `lookiero`). The detail's diff/briefs are
  still mock (Phase 3).

## Phase 1.5 — Python backend (in progress)
The backend is moving from Node to **Python** so the LangGraph agent layer is native, not bridged over
HTTP. Parity-first: stand up the Python side serving the same `/api` contract against the same state
dir, verify, then retire Node. See [architecture.md](architecture.md) for current status.
- [x] Port `storage` / `presenter` / `gh` (stdlib only); FastAPI `GET /api/health` + `GET /api/prs`;
  pytest parity with the seeded-snapshot tests.
- [x] `POST /api/run` + the gh-driven run path (list/diff/checks → snapshot). AI fields stay empty —
  they're the agent layer's job, not the run's.
- [x] CLI ported to Typer (`run`/`view`/`set-repos`/`clean`).
- [ ] Confirm parity, point the Vite dev proxy at the FastAPI port, retire the Node `engine/`/`server/`/CLI.

## Phase 2 — Summary tab (Overview / Stage 1)
The first tab of a selected PR: AI summary + risk list + files-changed list.
- [ ] **Agent layer, first slice:** the `initial-summary` task → `{what_it_does, suggestions, risks[]}`
  (ai-features §1). This is the first real use of the router + worker (agentic layer §12 steps 1–2).
- [ ] Render the files-changed list (names + diffstat). File expanders can be stubbed here and filled
  in Phase 3 (they share the `summary` task).
- [ ] Header: state badge, repo#n, branch→base, checks, diffstat (data from Phase 1).
- **Ship:** open a PR → read a real summary, risks, and the changed-files list.

## Phase 3 — Local file summaries + Explain  **(includes the diff viewer)**
- [ ] **Prerequisite — diff viewer:** a unified-diff parser (raw `gh pr diff` → `files/hunks/lines`),
  the all-code (full-file) view, the Minimal/All-code toggle, file bar + code pane (`DiffCenter`).
  Deterministic, no AI. Cache by `(head_oid, path)`. *(The largest pure-engineering piece.)*
- [ ] `summary` task at file granularity → Low/Mid/High in one call (ai-features §2). Powers the
  Phase-2 expanders and Explain → Summarize. Pre-warm during the run.
- [ ] `explain` task: line "Ask" and selection-explain (ai-features §3–4).
- [ ] **Durable memory foundation** (agentic layer §6, §12 step 3): the genesis scan, the 3-level read,
  the memory-first lookup — so reviews start grounding in repo-specific facts.
- [ ] Knowledge-level (`low|mid|high`) state, persisted across files/PRs.
- **Ship:** browse real diffs; expand a file for an AI summary; select lines → Explain.

## Phase 4 — Discuss
Open-ended, multi-turn chat about a file or selection.
- [ ] Conversation state per `(PR, file/selection)`; stream assistant tokens over SSE (ai-features §6).
- [ ] "Add to review" turns a useful answer into a review item (shared schema, ai-features).
- [ ] **Taxonomer** (agentic layer §7, §12 step 4): discuss/analyze findings flow into durable memory.
- **Ship:** ask open questions about the code, in context.

## Phase 5 — Deep analysis
The cross-file "deep clean" pass.
- [ ] `deep-analysis` task (ai-features §7): the expensive, **agentic** task — reads the repo at
  `head_oid` via read-only tools, dynamic fan-out over the diff (agentic layer §8).
- [ ] **Memory lifecycle** (agentic layer §6.4, §12 step 5): fork on PR open, taxonomer consolidation,
  promote to `main` on merge-detection; concern resolution via `status`.
- [ ] Render the deep banner/list; accepted items flow into the review.
- **Ship:** one button → a thorough, cross-file review pass.

## Final — Integration
Tie it together and make it a real desktop app.
- [ ] Stage 3 **Review assembly**: collect accepted items → editable final comment (`final-summary`
  task, ai-features §8).
- [ ] *(Optional, side-effecting)* **Submit to GitHub** — `gh pr review` (+ inline review-comments
  API). Guardrails: verify scopes on startup, explicit confirm, idempotency, dry-run preview. The
  engine has **never written back** before — this is the one place prtracker stops being read-only.
- [ ] Settings UI for repos (replaces `set-repos`); theme + tweaks persistence; a "Repo memory" view
  to inspect/edit/clear what the app has learned (trust + control).
- [ ] **Electron** wrapper (backend → main process, web → renderer); self-host fonts + Lucide.
- [ ] Background/scheduled run + new-PR notification.
- **Ship:** the full prtracker desktop app.
