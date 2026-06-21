# prtracker — app UI kit

A high-fidelity, click-through recreation of the prtracker desktop app: the tool that reads all open PRs across the repos in your org and renders a Claude-written summary, suggested review comment, and a diff viewer with inline suggestions.

## Run it
Open `index.html`. It loads the design-system bundle (`../../_ds_bundle.js`), so the bundle must be compiled (it is regenerated automatically each turn).

## Shape: sidebar + a 3-stage review flow
A persistent **PR rail** (left, ordered by time) plus a main window that steps through a single PR's review:

1. **Overview** (`Stages.jsx` · `OverviewStage`) — the AI summary, a "worth a look before you merge" risk list, and the files-changed list where each file expands to a brief AI summary of what changed in it (at the chosen knowledge level).
2. **Files** (`DiffCenter.jsx`) — per-file diff with a vertical file bar, a full relative-path header, **Minimal / All-code** display toggle, and the AI actions:
   - **Explain ▾** — Summarize file (with a Low/Mid/High knowledge selector), Explain a selection (highlight lines like copy-paste → pick difficulty), Analyze & suggest (drops inline notes + adds them to the review).
   - **Discuss ▾** — Discuss this file or Discuss a selection: an open-ended chat ("is this the best option? what would you do instead?").
   - Per-line **Ask Claude** on hover.
   Anything you accept flows into the review.
3. **Review** (`Stages.jsx` · `ReviewStage`) — every drafted comment (from Ask / Analyze / Discuss) on the left, and a big editable **final review** comment on the right with Comment / Approve / Request-changes + Submit.

The stepper at the top navigates the three stages; picking a different PR resets to Overview.

## Knowledge level & AI color
The **Low / Mid / High** knowledge control lives in the Explain → Summarize flow and the selection bar; it tunes how technical every AI explanation is and persists across files/PRs. All AI surfaces use the **merged-purple** (`--ai`); user actions stay blue.

## Structure
- `data.js` — sample PRs (+ per-PR risk flags), the per-file diff (minimal hunks + full file + level-keyed summaries + analyze notes), and line-level Ask insights — modeled on `lookiero/buying-recommendation#59`.
- `ui.jsx` — shared helpers (`Icon`, `StateBadge`, `DiffStat`, `Checks`).
- `AppShell.jsx` — `TopBar`.
- `PRRail.jsx` — left PR list. `DiffCenter.jsx` — stage 2. `Stages.jsx` — stepper + stages 1 & 3.

All primitives (Button, Badge, Tabs, Textarea, Dropdown, Dialog, Toast, …) come from the design system — the kit only composes them. Icons are Lucide (CDN).

> Recreation note: prtracker has no prior visual design, so this kit *establishes* the product UI from the brand foundations. The diff is real only for PR #59; other PRs reuse it as sample content.
