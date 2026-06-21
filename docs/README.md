# prtracker — docs

How prtracker gets from **what exists today** (a CLI engine + a built mockup) to the **desktop app**
the design system describes: a 3-stage PR review cockpit driven by an agentic backend.

Read in order:

1. **[architecture.md](architecture.md)** — the layers (web · Python/FastAPI backend · engine · agent
   layer), the state model & data contract, how to run & test. Marks current vs target.
2. **[ai-features.md](ai-features.md)** — every AI moment as a product surface: UI binding, context,
   output contract, cache key. (Prompts are deliberately *not* pinned — they need testing.)
3. **[agentic-layer.md](agentic-layer.md)** — **the authority for everything AI.** The paid-API,
   Python LangGraph multi-agent system: `task → router → agent → taxonomer`, difficulty tiers, the
   git-versioned per-repo memory.
4. **[building-phases.md](building-phases.md)** — the milestone plan, each phase shippable on its own.
5. **[design-system-cheatsheet.md](design-system-cheatsheet.md)** — the brand/design-system digest.

## The shape, in one sentence

Keep the "dumb" engine (list/diff/state, now Python), add the data it doesn't fetch yet (PR state,
checks, a structured diff), expose it over FastAPI, point the React mockup at it instead of
`window.PRT_DATA`, and serve every AI moment from the agent layer.

## Settled decisions

| Decision | Resolution |
|---|---|
| UI language | **English** everywhere (UI, prompts, generated content). |
| Inference | **Paid Anthropic API**, multi-model and tiered by difficulty, via Python LangGraph. |
| Backend | **Python** (FastAPI), migrating off the original Node service. Web stays React/Vite. |
| Shell | Local server in a browser first; **Electron** in the final phase. |
| Write-back | Draft now; submit to GitHub behind explicit confirm in the final phase. |

> *Historical note: prtracker was first sketched as a free **Claude Code extension** shelling out to
> `claude -p` (no paid API). That was dropped — too much plumbing for too little, and it boxed in what
> the agents could do. It's an agentic pipeline now.*
