# AI Features

Every AI moment in the app, as a **product surface**: where it appears, the context it needs, the
**output contract** the UI consumes, and the cache key. Each one is served by a **task** in the
[agentic-layer.md](agentic-layer.md) (which owns *how* — routing, difficulty, memory, the taxonomer).

> **Prompts are intentionally not pinned here.** The exact wording, system-prompt shape, and
> few-shot/structure choices need real testing to settle — what reads best at "low/mid/high", how
> aggressive `analyze` should be, how `risks` are leveled. Each feature below **hints** the intent;
> treat the prompt as a tuning knob, not a spec. The **output schemas are the contract** (the React
> app already depends on them via `web/public/ds/data.js`) — those are firm; the prompts that produce
> them are not.

## Shared rules (every feature)

- **The output schema is the contract.** Match `data.js` shapes exactly. On the paid API, prefer
  **native structured output** (a JSON schema on the request) over parse-and-pray.
- **Scope context tightly.** Per-file / per-selection features get *that file or range*, not the whole
  diff. Tighter context = faster, cheaper, sharper, and no truncation. Only the whole-PR summary and
  deep-analysis need the big diff.
- **Cache key always includes `head_oid`** (immutable per push) → unchanged commits never recompute.
  This is the same SHA-stable caching the snapshot/diff layers use.
- **Language is English** everywhere (UI, prompts, generated content) — settled.
- **Knowledge level (`low|mid|high`)** is a first-class parameter the mockup threads through
  everything; it tunes how technical an answer is.
- **Difficulty** (which model) for each feature is decided by the router — tools stay always-available
  and memory is consulted first. See the agentic layer's task catalog.

---

## 1. Initial summary + risks  (overview / Stage 1)
The first tab of a selected PR: AI summary, the risk list, suggestions. Backs `data.js`
`summary / suggestions / latest_changes / risks`.
- **Task:** `initial-summary` (PR-wide), generated on PR open / run.
- **Context:** PR title, full diff (clipped), checks, comments, reviews — all already gathered by the
  engine.
- **Output contract:**
  ```json
  { "what_it_does": "…", "latest_changes": "…", "suggestions": "…",
    "risks": [ { "level": "warn", "text": "…one specific sentence, real identifiers…" } ] }
  ```
  `risks[].level ∈ error|warn|info` (error = blocking, warn = real risk, info = note).
- **Prompt hint:** concise "what it does", and 2–4 reviewer-facing risks each referencing real
  identifiers. *(Wording TBD — testing.)*
- **Cache:** the snapshot entry (keyed by `head_oid`).

## 2. Per-file summary — Low / Mid / High
Backs the overview file expanders and Explain → Summarize. Mirrors `data.js` `summary:{low,mid,high}`.
- **Task:** `summary` at **file** granularity.
- **Context:** file path, that file's hunks (more surrounding lines for `high`), PR title.
- **Output contract:** `{ "low": "…", "mid": "…", "high": "…" }` — one call returns all three depths
  (cheaper than three calls).
- **Prompt hint:** low = a non-engineer can follow; mid = a reviewing engineer; high = terse expert,
  names identifiers/commands. *(Exact register per level is the thing to test.)*
- **Cache:** `(head_oid, path)`. Pre-warm during the run.

## 3. Line "Ask"
Per-line hover action; a level-keyed answer that may carry a concrete suggestion. Mirrors
`PRT_INSIGHTS`.
- **Task:** `explain` at **chunk** granularity (single line + window).
- **Context:** the exact line, a window of ±N lines, file path, level.
- **Output contract:**
  ```json
  { "answer": { "low": "…", "mid": "…", "high": "…" }, "suggestion": "…replacement line, or null" }
  ```
- **Prompt hint:** explain the line's purpose / risk / whether it needs changing at all three levels;
  `suggestion` only when a concrete edit helps, else null.
- **Cache:** `(head_oid, path, trimmed-line-content)` — anchoring by content survives small diff shifts.

## 4. Explain a selection
A highlighted line range → an explanation at a chosen difficulty.
- **Task:** `explain` at **chunk** granularity (range).
- **Context:** the selected range (verbatim), file path, level.
- **Output contract:** `{ "explanation": "prose at the requested level" }`.
- **Cache:** `(head_oid, path, rangeStart, rangeEnd, level)`.

## 5. Analyze & suggest (per file)
Drops inline notes anchored to lines **and** adds review items. Mirrors `data.js` `analysis[]`.
- **Task:** `discuss`/analyze at **file** granularity (a focused review pass).
- **Context:** this file's diff only.
- **Output contract:**
  ```json
  [ { "key": "…anchor line content…", "text": "one-sentence finding", "suggestion": "…|null" } ]
  ```
  `key` is the existing line the UI attaches the note to. Empty array if clean.
- **Prompt hint:** senior-engineer review; concrete, anchored findings only. *(How strict = testing.)*
- **Cache:** `(head_oid, path, "analyze")`.

## 6. Discuss (open-ended, multi-turn)
Open-ended chat about a file or selection, with streaming.
- **Task:** `discuss` (chunk/file/PR-wide depending on what's in focus).
- **Context:** a preamble (role + the file/selection under discussion) + the running message history,
  persisted per `(PR, file/selection)`.
- **Streaming:** stream assistant tokens to the bubble over SSE.
- **Output:** assistant turns are prose; a turn may surface "Add to review" → becomes a review item
  (schema below).

## 7. Deep analysis (cross-file)
The "deep clean" pass: tests, CI, rollout, cross-service impact. Mirrors `PRT_DEEP`.
- **Task:** `deep-analysis` (PR-wide, agentic — the most expensive task; reads the repo itself).
- **Context:** all files' diffs + PR metadata + checks + comments/reviews; plus read-only repo tools
  at the PR's `head_oid`.
- **Output contract:**
  ```json
  [ { "file": "poetry.lock", "severity": "warn", "text": "…", "suggestion": "…optional…" },
    { "file": "—", "severity": "error", "text": "…PR-wide finding…" } ]
  ```
  `file:"—"` = a finding not tied to one file.
- **Cache:** `(head_oid, "deep")`.

## 8. Final review composition
- **Task:** `final-summary` (PR-wide, mostly mechanical).
- **Context:** all accepted review items + the chosen verdict + PR title.
- **Output:** one coherent review comment. Deterministic concatenation is the floor; a light AI pass
  smooths prose. The result is what the submit path sends to GitHub — **always editable before submit.**

---

## Review-item schema (the spine of Stage 3)
Everything "Added to review" — from Ask, Analyze, or Discuss — normalizes to:
```json
{ "id": "…", "prId": "repo#n", "tag": "ask|analyze|discuss",
  "file": "poetry.lock", "line": 1202, "text": "…", "suggestion": "…|null" }
```
This is the contract between the AI features (producers) and the review stage (consumer) — pin it early.

## Notes that will inform the prompts (when we tune them)
- Anchor by **line content**, not line number — survives small diff shifts (why `PRT_INSIGHTS` /
  `analysis` are keyed by trimmed content).
- When a feature feels slow or vague, the fix is almost always **less context, more specific** — scope
  to the selection, not the file; the file, not the PR.
- The durable per-repo **memory** (agentic layer §6) is grounding for all of these — repo-specific
  facts beat generic advice. Relevance is by `path`, not similarity.
