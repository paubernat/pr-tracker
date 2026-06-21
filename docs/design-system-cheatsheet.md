# Design System cheat-sheet

Digest of `prtracker Design System/` so you don't have to re-read it. Source of truth is that
folder's `readme.md`; this is the working summary. Brand direction: **refined-minimal dev tool,
dark-first (full light theme), blue accent used sparingly, everything else neutral slate.**

## The one rule that defines the look
**Blue = "a thing you do." Purple = "this came from the model."**
- `--accent` (blue) → primary buttons, links, focus rings, selection, active nav.
- `--ai` (purple, = merged-PR purple) → every Claude/AI surface: summaries, Explain, line answers,
  analyze notes, discuss. Tokens: `--ai`, `--ai-soft`, `--ai-border`, `--ai-text`.
Never mix them up — it's the core semantic of the UI.

## Color tokens
- **Neutrals:** cool blue-tinted slate ramp `--slate-0…950`. Dark bg 950/925, cards 900, borders 800,
  muted text 400–500. Surfaces via `--surface-1/2/3`, `--bg-app`, `--bg-canvas`.
- **PR state (load-bearing):** open=green, merged=purple, closed=red, draft=grey. Each has solid
  (`--state-open`) + soft tint (`--state-open-soft`). Also `--state-warn`.
- **Diff:** green add / red del, each with body bg (`--diff-add-bg`), stronger gutter
  (`--diff-add-gutter`), readable text (`--diff-add-text`); hunk header `--diff-hunk-bg`.

## Type
- **Geist** for UI, **JetBrains Mono** for *any identifier* — repo, branch, version, diff stat, cost,
  file path, code. If it's a thing you could copy-paste into a terminal, it's mono.
- Headings semibold (600), tight tracking (−0.02/−0.03em). Body 14px / line-height 1.65.
- Uppercase tracked **section labels** at 11px ("WHAT THIS PR DOES"). `--font-sans`, `--font-mono`,
  `--text-*`, `--mono-*`, `--fw-*` tokens.

## Spacing / shape / motion
- 4px grid (`--space-*`). Rails: sidebar 248px, top bar 56px, content max ~1080px centered.
- Radii: controls 6px, cards 10px, dialogs 14px, pills full (`--radius-sm/md/lg/pill/xs`).
- Borders hairline 1px; **dark separates with borders, light with soft shadows**
  (`--shadow-xs/sm/md/pop/lg`, focus ring `--shadow-focus`).
- Motion 110/180/280ms, easing `cubic-bezier(0.4,0,0.2,1)`. No bounce, no decorative loops.

## Iconography & voice
- **Lucide** (CDN), 1.75px stroke, 16px in UI. Git-family leads: `git-pull-request-arrow`,
  `git-merge`, `git-pull-request-closed/-draft`, `git-branch`, `git-compare`, `file-diff/-code`.
- **`sparkles` marks Claude/AI moments.** **No emoji** — icons carry meaning.
- Copy: calm, factual, second person, **sentence case** everywhere (except uppercase section labels
  and the always-lowercase `prtracker` wordmark). The two content pillars are *always* named
  **"What this PR does"** and **"Suggestions"**. Specific over vague; identifiers in mono; exact numbers.

## How the code is organized
- `styles.css` — single entry; imports `tokens/*.css` (colors, typography, spacing, elevation, fonts,
  base) and pulls webfonts. Link it and you get every token.
- `components/` — React primitives via `window.PrtrackerDesignSystem_2268ce`:
  `forms/` (Button, IconButton, Input, Textarea, Select, Checkbox, Radio, Switch),
  `display/` (Card, Badge, Avatar, Tabs), `overlay/` (Dialog, Tooltip, Dropdown, Toast). Each has
  `.jsx` + `.d.ts` + `.prompt.md`.
- `_ds_bundle.js` — compiled bundle the mockup loads at runtime.
- `ui_kits/prtracker/` — **the app mockup** (best reference for composition):
  - `index.html` — shell + the real app CSS (the `prt-*` classes) + React/Babel/bundle wiring.
  - `data.js` — **the data-shape contract** (`PRT_DATA`, `PRT_DIFF`, `PRT_INSIGHTS`, `PRT_DEEP`).
  - `AppShell.jsx` (TopBar), `PRRail.jsx` (sidebar), `DiffCenter.jsx` (Stage 2 diff), `Stages.jsx`
    (stepper + Stage 1 Overview & Stage 3 Review), `ui.jsx` (Icon, StateBadge, DiffStat, Checks).
- `slides/`, `guidelines/*.card.html`, `assets/` (logomark + wordmark SVGs).

## Caveats (from the DS readme)
- Fonts load from Google Fonts CDN (`@import`); self-host for production.
- Icons are Lucide via CDN — a substitution (no icon set was provided).
- The logomark is original to this system. All easy to revise.

## When building UI, the 6 defaults that make it look like prtracker
1. Dark theme first; blue accent sparingly; neutral slate everywhere else.
2. Geist UI / JetBrains Mono for every identifier.
3. PR state = color (open green, merged purple, closed red, draft grey).
4. Lucide git-family icons; `sparkles` for AI; no emoji.
5. Sentence case; lowercase `prtracker`; pillars named "What this PR does" / "Suggestions".
6. **Purple for AI output, blue for user actions.**
</content>
