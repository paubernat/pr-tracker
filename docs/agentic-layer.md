# Agentic Layer

How prtracker's intelligence works: it runs **token-first on the paid Anthropic API**, orchestrated
with **Python LangGraph**. The intelligence is **one agent graph per PR**. Each task is sized by
**difficulty** so trivial calls don't burn Opus tokens — a **router** picks the **model**
(Haiku/Sonnet/Opus) per task. Tools (web + read-only repo) are always available; the agent just
consults the **durable, git-versioned per-repo memory** *first*. Everything an agent learns flows
back into that memory, and a **final node** turns the review into a PR comment.

This is the authoritative design for everything AI in prtracker. The product surface each task backs
(UI bindings, I/O contracts, cache keys) is in **[ai-features.md](ai-features.md)**; how it's all
wired into the running system is in **[architecture.md](architecture.md)**.

---

## 1. Decisions (locked)

- **Provider:** Anthropic, **multi-model** — `claude-haiku-4-5` / `claude-sonnet-4-6` /
  `claude-opus-4-8`, chosen per task by difficulty.
- **Difficulty** is per-task and picks the **model** — `model tier · reasoning effort · context
  budget`. It does **not** gate tools: web + read-only repo tools are always available; the agent
  consults durable memory *first* (memory-first).
- **Orchestration:** Python **LangGraph** (`StateGraph`). The graph state *is* the per-PR blackboard.
- **Per-task spine:** `task → router → agent → taxonomer`.
- **Router** is always a dedicated node (cheap — tiny prompt; its output is the **difficulty/model**
  for the task).
- **Two memories:** the transient **per-PR blackboard** (graph state) and the **durable per-repo
  memory** (markdown + frontmatter).
- **Memory writes go through one writer** (the taxonomer) and **graduate to `main` only on PR merge**
  (so rejected/rewritten PRs never poison memory).
- **Final summary** = collect the PR's `concerns` → render a PR review comment (always editable before
  it's sent to GitHub).
- **Backend is Python** (the graph is native Python; the HTTP layer is FastAPI). Web stays React.

Genuinely open items are in §13.

---

## 2. System graph

The authoritative graph is the LangGraph `StateGraph` in code; this is the picture of it.

```mermaid
flowchart TD
    T["Task<br/>(initial-summary · summary · explain · discuss · deep-analysis · final-summary)"] --> R{"Router<br/>picks difficulty → model"}

    R -->|"low → Haiku"| AG["Agent (worker)<br/>tools always available"]
    R -->|"medium → Sonnet"| AG
    R -->|"high → Opus"| AG

    AG -->|"memory answered it — no external calls"| OUT["Response"]
    AG -->|"explored web / repo tools"| OUT
    AG -. "compacted result + exploration trace<br/>+ pre-tagged findings" .-> TAX["Taxonomer<br/>(single writer)"]

    MEM[("Durable repo memory")] -. "read first (memory-first)" .-> AG
    TAX -. "gate → write/supersede" .-> MEM

    OUT --> BB[("PR blackboard<br/>= graph state")]
    BB --> FIN["final-summary<br/>concerns → PR comment"]
```

Every task walks the spine `task → router → agent → taxonomer`. Each task's response lands in the
blackboard; the `final-summary` node reads it at the end.

---

## 3. The task catalog

Every AI moment is one **task** at one **granularity**. `default difficulty` is the router's starting
point; the router may revise it per call. The product features these tasks back are in
**[ai-features.md](ai-features.md)**.

| Task | Where | chunk | file | files (PR-wide) | Default difficulty |
|---|---|:--:|:--:|:--:|---|
| `initial-summary` | on PR open | – | – | ✅ | **medium** *(high TBD — §13)* |
| `summary` | tab 2 | ✅ | ✅ | – | low |
| `explain` | tab 2 | ✅ | ✅ | – | low |
| `discuss` | tab 2 | ✅ | ✅ | ✅ | medium |
| `deep-analysis` | tab 2 | – | – | ✅ | very high (agentic) |
| `final-summary` | end of review | – | – | ✅ | low (mostly mechanical) |

---

## 4. The router (a node)

A cheap, dedicated node (Haiku) on every task's path. Tiny prompt (~200-token system + ≤200-token
query); its output is just a **difficulty** — which **model** the agent should run on. Too cheap to
special-case, so every task passes through it — the only residual cost is one extra sequential
round-trip.

- **Difficulty → model.** `low → Haiku`, `medium → Sonnet`, `high / very high → Opus` (with matching
  reasoning effort and context budget). The router reads the task plus its default difficulty (§3) and
  may revise it per call. **That is the router's whole job — sizing the brain.**
- **Tools are not gated by difficulty.** Web search and read-only repo tools (`grep`/`ls`/`read`) are
  always available to the agent, on any model. Repo tools just need a checkout at the PR's `head_oid`.
- **Memory-first.** The agent always consults the durable repo memory *before* reaching for web or
  repo tools — if memory already answers the task, it responds with **no** external calls. That
  short-circuit (not a tier) is what makes the system cheaper over time.

---

## 5. The agent (worker)

The node that actually answers the task: reads memory *first* (memory-first), explores only if needed, produces the answer.
Two things it must do for the rest of the system to stay clean:

- **Hand the taxonomer a structured result, not just prose:** the answer **plus the exploration
  trace** (which files/docs it read). Provenance is what lets the taxonomer judge durability.
- **Pre-tag its findings against memory.** Because the agent already read memory (L0/L1) to answer, it
  marks each finding `new` / `confirms <entry>` / `contradicts <entry>`. This moves dedup *upstream*,
  to whoever best knows what's already stored — so the taxonomer adjudicates instead of searching blind.

---

## 6. Memory

### 6.1 Two layers — don't conflate them

| | Per-PR blackboard | Durable repo memory |
|---|---|---|
| What | the LangGraph `StateGraph` state for one review | the accumulated knowledge of a repo |
| Lifespan | one PR review | across all PRs (git-versioned) |
| Read by | every node; `final-summary` reads all | the agent on every task (memory-first) |
| Cost | ~free (it's graph state) | bounded by a token budget per bucket |

The blackboard is the **fork**; the durable memory is **`main`**. The bridge is the taxonomer (§7).

### 6.2 Durable taxonomy — fixed buckets, emergent contents

Per repo, under `~/prtracker/memory/<owner>__<repo>/`. **Markdown + light YAML frontmatter** —
human-readable, editable, git-diffable.

| File / dir | What | Origin | Kind |
|---|---|---|---|
| `structure.md` | structure + architecture, module map, build/run/test facts, domain glossary | extraction | learned |
| `concerns/` | problems & risks. Each carries `status: open\|resolved`; a resolved concern keeps its **resolution note in place** ("why we removed pattern X in #59") — never deleted, never moved, so open + resolved history live in one place | agent + human (discuss) | mixed (mutable) |
| `criteria.md` | declared standards: `AGENTS.md`, docs, conventions, "what good looks like" (may live outside the repo) | repo / human | declared |
| `external-documentation/` | summarized external docs analyzed | agent (web search) | learned |
| `external-repositories/` | contracts with connected repos | deep-analysis (cross-repo) | learned |

**Frontmatter** — minimal common fields, plus a few category-specific:
```markdown
---
source: buying-recommendation#59     # PR | web:<url> | repo-scan
head_oid: abc123                      # only on code-derived facts → staleness signal
updated_at: 2026-06-19
confidence: high
# concerns/ also: status, resolution, severity, path
# external-repositories/ also: repo, contract   | external-documentation/ also: url
---
Auth uses google-auth; rsa was swapped for cryptography (native wheel → CI must build it).
```

Each bucket is **token-bounded**; over budget → a compaction pass merges/evicts within that bucket
(low `hits` + stale `head_oid` go first).

### 6.3 Reading — three levels of progressive disclosure (no RAG)

The memory is bounded *by design*, so embeddings/RAG aren't needed (those are for corpora too big for
context — the opposite goal). The agent zooms in only as far as it needs:

```
L0  MEMORY.md (manifest)  one line per bucket         ── always in context ──▶ "open this bucket?"
L1  per-bucket header      digest + table of contents  ── loaded if L0 says yes ──▶ "which entry?"
L2  the entries            full fact / concern text    ── loaded on demand ──▶ the content
```

A one-line bucket summary decides *whether to open the bucket*; the bucket's own digest + TOC decides
*which entry to read*. Backed by two memory-scoped tools — `read_memory(bucket, entry?)` and
`grep_memory(query)` — deterministic, no vector store. Auto-injection relevance (the memory-first lookup) is by `path`
frontmatter, not similarity. The L1 digest is refreshed by the taxonomer in the same pass it writes.

### 6.4 Lifecycle — git-shaped

```
PR opens    ─▶ fork:   copy main's memory into the PR's blackboard
during      ─▶ local:  agents mutate the fork
review done ─▶ async:  the taxonomer consolidates the fork into clean durable facts
PR merges   ─▶ merge:  promote the fork's facts into main's memory
```

Facts about a PR's *new* state are **provisional until merge** — gating promotion on merge means a
rejected/rewritten PR never pollutes `main`. Facts about the *existing* code can be written
immediately. **Merge detection** today = "the PR left the open list" (prtracker polls open PRs; real
webhooks are later). **Conflicts** (two PRs editing the same module's knowledge) → **flag for the
human** for now; an agentic knowledge-merge resolver is deferred.

---

## 7. The taxonomer — the single writer

Nothing writes durable memory directly. One **taxonomer** owns all writes, so dedup / supersede /
budget decisions happen in one consistent place. It runs **async, after the answer is returned**
(never blocks the user), and only when the agent **explored something new** (used web or repo tools)
— a memory-only answer learned nothing, so extraction is skipped entirely.

Split in two, to **spend in proportion to blast radius** (a memory write is read by *every future
review of the repo*):

- **Gate (cheap — Haiku or pure rules):** runs when invoked, asks only "is there anything new worth
  writing?". Most candidates die here.
- **Write (Sonnet; compaction may use Opus):** runs only when the gate passes. Dedup, contradiction
  detection, supersede, and rewording the merged entry are judgment calls — a weak model here would
  corrupt the shared asset. The upstream pre-tagging (§5) makes this an adjudication, not a search.

**On survivors:** pick the bucket, then **write / merge / supersede** (`head_oid` tells newer from
older — a contradiction *replaces*, never appends), stamp provenance, refresh the bucket's L1 digest,
compact if over budget. "Durable" filter, in order: (1) not ephemeral, (2) not already known,
(3) verified by the trace not speculated, (4) generalizable scope (path/module, not a line number).

---

## 8. Deep analysis (TBD — dynamic)

The deep cross-file pass is a **dynamic** parallel fan-out: the router looks at the diff and opens
only the relevant branches, sharing the diff as context, merging findings into the blackboard. The
exact branch mapping (one per memory bucket / per touched module / a mix) is **not yet decided** —
revisit when we build it.

---

## 9. Final summary

A terminal node. Gathers the PR's `concerns` (the spine of the review) plus any accepted discuss/
analyze items, and renders them into one coherent PR review comment — mostly mechanical, with at most
a light pass for readable prose. **Always shown editable before it is sent to GitHub.**

---

## 10. Genesis: the initial repo scan

The first time a repo is touched, a one-time bootstrap seeds memory: a cheap agent runs `ls`/`grep`/
`read`, writes `structure.md`, and reads `AGENTS.md`/README/docs into `criteria.md`. `concerns/`
starts **empty** (no hallucinated problems). This is the `main` the first PR forks from.

---

## 11. Topology

```
React web ──HTTP──▶ Python backend (FastAPI)
                    ├─ engine (gh + snapshots + state)
                    └─ LangGraph agent layer ──▶ Anthropic API (Haiku / Sonnet / Opus)
```

The engine stays the source of truth for `gh`, snapshots, and state; the agent layer does all AI
work. See **[architecture.md](architecture.md)** for how these map onto the running code.

---

## 12. Build order

The product milestones are in **[building-phases.md](building-phases.md)**; this is the build order
*within* the agent layer.

1. **Router node** — first; the most self-contained piece. It picks difficulty → model from day one;
   the memory-first short-circuit only kicks in once memory exists.
2. **Agent + task catalog** — the worker and the `task × granularity` tasks at static difficulties.
3. **Durable memory** — taxonomy files, the 3-level read, the memory-first lookup; + the genesis scan.
4. **Taxonomer** — gate + write; pre-tagged dedup; supersede.
5. **Memory lifecycle** — fork/merge on merge-detection; concern resolution via `status`.
6. **Deep analysis + final summary.**
7. **Later:** webhooks, agentic conflict-merge, cross-repo.

---

## 13. Open decisions

- **`initial-summary` difficulty:** medium (default) vs high.
- **Deep-analysis fan-out mapping:** dynamic is decided; per-bucket / per-module / mix is TBD (§8).
- **Memory format:** markdown+frontmatter is the lean default; revisit only if programmatic
  budgeting/eviction proves to need JSON.
- **Per-task prompts:** intentionally not pinned yet — they need testing to settle (see
  [ai-features.md](ai-features.md)).
