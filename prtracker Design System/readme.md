# prtracker Design System

The design system for **prtracker** — a desktop app that watches every open pull request across the repos configured for your organization and, for each one, shows a Claude-written **summary** of what it does, **suggestions** for changes (drafted as a ready-to-send review comment), and a **diff viewer** of the files changed with inline suggestions you can leave or read from teammates.

> **Product context.** prtracker grew out of a CLI (`prtracker view`) that prints, per PR: repo + number, branch, title, author, a "Qué hace / What it does" summary, and "Sugerencias / Suggestions". Example basis for this system — `lookiero/buying-recommendation#59`, _"Update dependency google-auth to v2.53.0"_. The desktop app is the GUI for that workflow.

## Sources
- No prior codebase, Figma, or brand was supplied. This system **establishes** prtracker's visual identity from scratch, grounded in the CLI's content model. The reference material was a single CLI transcript (the `google-auth` PR above), reproduced as sample data in `ui_kits/prtracker/data.js`.
- If a real prtracker repo or Figma exists, attach it and this system should be reconciled against it.

## Direction (decided with the user)
Refined-minimal developer tool · **dark-first** with a full light theme · **blue** accent · **Geist** for UI, **JetBrains Mono** for code/diffs · comfortable density · code-editor feel for the diff. The app is a **full desktop application on a large screen** (not a side panel).

---

## CONTENT FUNDAMENTALS
How prtracker writes.

- **Voice — calm, factual, second person.** Copy addresses the reviewer as "you" and describes the PR neutrally. Claude's output is framed as assistance, never as a verdict: _"Claude drafted this review comment. Edit it, then submit."_
- **Two content pillars, always named the same way:** **"What this PR does"** (the summary) and **"Suggestions"** (the recommendations). Mirror the CLI's "Qué hace / Sugerencias" split.
- **Summaries are descriptive; suggestions are imperative.** Summary: _"Bumps google-auth from 2.47.0 to 2.53.0… replaces rsa with cryptography."_ Suggestion: _"Verify the Python floor… run `poetry lock --check`."_ Suggestions lead with the verb.
- **Specific over vague.** Reference real identifiers — package names, versions, file names, commands — in `mono`. Numbers are exact (`2.53.0`, `+1,204 −38`, `$0.21`), never "a lot".
- **Casing.** Sentence case everywhere — headings, buttons, labels. The one exception is the small uppercase tracked **section labels** ("PULL REQUESTS", "WHAT THIS PR DOES"). The wordmark is lowercase: **prtracker**.
- **Length.** Summary ≈ 2–4 sentences; suggestions ≈ 2–4 actionable sentences. Row excerpts clamp to 2 lines.
- **Tone is quietly confident, never breathless.** No exclamation marks, no hype. _"You're all caught up."_ is about as warm as it gets.
- **Bots are first-class.** `renovate[bot]` and friends appear as authors with a squared avatar + an `info` badge. Don't hide automation.
- **No emoji.** Iconography carries meaning instead (see below).
- **Language:** English (the source CLI is bilingual ES/EN; this system standardizes on English — flag if Spanish UI is needed).

---

## VISUAL FOUNDATIONS

**Themes.** Dark is the default (`[data-theme="dark"]` / `:root`); light is a full peer (`[data-theme="light"]`). Every surface, text and border token is defined for both. The app ships a theme toggle.

**Color.**
- A cool, slightly blue-tinted **slate** neutral ramp (`--slate-0 → 950`) builds every surface, border and text color. Dark app background sits at 950/925; cards at 900; borders at 800; muted text at 400–500.
- **Blue** is the single accent (`--accent` = blue-400 on dark, blue-600 on light) — primary buttons, links, focus rings, selection, the active node in the logo. Used sparingly; most of the UI is neutral.
- **AI = purple.** Every Claude/AI surface — file summaries, the Explain control, line-level answers, analysis notes, the live review hints — uses `--ai` (aliased to the **merged-PR purple**). This is deliberate: purple means "this came from the model," blue means "this is a thing you do." Tokens: `--ai`, `--ai-soft`, `--ai-border`, `--ai-text`.
- **PR-state semantics** are load-bearing: **open = green**, **merged = purple**, **closed = red**, **draft = grey**. Each has a solid (`--state-open`) and a soft tint (`--state-open-soft`).
- **Diff colors** are tuned against the dark canvas: green additions / red deletions, each with a body tint (`--diff-add-bg`), a stronger gutter tint, and a readable text color.
- Imagery: there is essentially none — this is a text-and-code product. "Atmosphere" is one restrained radial accent glow on the title slide and nothing more. Keep it clean.

**Type.** Geist (UI) + JetBrains Mono (code). Headings are semibold (600) with tight tracking (−0.02 to −0.03em). Body is 14px at a relaxed 1.65 line-height for reading summaries. Anything that is an identifier — repo, branch, version, diff stat, cost — is **mono**. Uppercase tracked labels at 11px mark section starts.

**Spacing & layout.** 4px base grid. Comfortable density. Fixed rails: sidebar 248px, top bar 56px, content max ~1080px and centered. The list and detail views are centered columns; the diff view is a 2-pane (file list + code) layout.

**Corners & borders.** Small, restrained radii — controls 6px, cards 10px, dialogs 14px, pills full. Borders are hairline (1px). Dark theme leans on **borders** for separation; light theme leans on **soft shadows**.

**Elevation.** Shadows are subtle and used only where something genuinely floats: cards on hover (`--shadow-md`), menus/popovers (`--shadow-pop`), dialogs (`--shadow-lg`). Resting cards on dark use a border, not a shadow.

**Motion.** Quick and unfussy. Durations 110/180/280ms; standard easing `cubic-bezier(0.4,0,0.2,1)`, entrances use `--ease-out`. Dialogs fade + rise 8px; dropdowns fade + drop 4px; toasts slide in from the right. No bounces, no looping/decorative animation.

**Interaction states.**
- **Hover:** surfaces lighten one step (`surface-2 → 3`); ghost items pick up a `surface-2` background; cards gain border + shadow; the row chevron nudges right 2px.
- **Press:** buttons translate down 0.5px (no shrink).
- **Focus:** a 3px accent ring (`--shadow-focus`) — always visible for keyboard users.
- **Selected/active:** soft accent tint background + accent text/icon (nav items, active diff file).

**Transparency & blur.** Used in exactly two places: the dialog scrim (dark, `blur(3px)`) and the sticky detail back-bar (`color-mix` + `blur(8px)`). Not decorative.

**Cards.** Hairline border, 10px radius, `surface-1` fill, no resting shadow on dark. `interactive` adds hover lift; `accent` adds a 3px left bar for the selected/highlighted item; `raised` opts into a shadow. Headers and footers are divided by hairline rules; footers sit on `surface-2`.

---

## ICONOGRAPHY
- **Library: [Lucide](https://lucide.dev)** (loaded from CDN — `unpkg.com/lucide`). Chosen for its calm, even **1.75px stroke** and rounded caps, which match the refined-minimal direction. **This is a substitution** — prtracker had no icon set; if you adopt a different one, swap it here and in the cards/kit. Standard size 16px in UI, 22px in the iconography card.
- **Git-family icons lead the vocabulary:** `git-pull-request-arrow`, `git-merge`, `git-pull-request-closed`, `git-pull-request-draft`, `git-branch`, `git-compare`, `file-diff` / `file-code`. State badges pair the matching git icon with the state color.
- **Claude/AI moments use `sparkles`.** Summaries, the drafted suggestion, and re-run actions are marked with it in the accent color.
- **No emoji. No unicode glyphs as icons** (except the mono `+` / `−` diff signs and `@@` hunk markers, which are real diff syntax).
- **Logo:** `assets/logomark.svg` (branch-merge glyph; the merge node is `--accent`) and `assets/logo-wordmark.svg`. The wordmark is always lowercase. Both use `currentColor` for the structural strokes so they invert cleanly between themes; the accent node stays blue.

---

## Index / manifest

**Foundations (CSS — `styles.css` imports all of these):**
- `tokens/fonts.css` — Geist + JetBrains Mono (CDN @import — see caveat) and family vars.
- `tokens/colors.css` — palette + dark/light semantic aliases, PR states, diff colors.
- `tokens/typography.css` — scale, weights, line-heights, tracking.
- `tokens/spacing.css` — 4px grid + layout rails.
- `tokens/elevation.css` — radii, borders, shadows, motion.
- `tokens/base.css` — reset + element defaults + scrollbars.

**Components** (`components/<group>/`) — React primitives, consumed via `window.PrtrackerDesignSystem_2268ce`:
- `forms/` — Button, IconButton, Input, Textarea, Select, Checkbox, Radio (+ RadioGroup), Switch
- `display/` — Card, Badge, Avatar (+ AvatarGroup), Tabs
- `overlay/` — Dialog, Tooltip, Dropdown, Toast (+ ToastViewport)

**UI kit** (`ui_kits/prtracker/`) — the desktop app: PR list, PR detail (Summary / Suggestions / Files changed), and the diff viewer with inline suggestions. See its `README.md`.

**Slides** (`slides/`) — title, section, metrics, quote, content. 1280×720, on-brand.

**Specimen cards** (`guidelines/*.card.html`) — the swatches/specimens shown in the Design System tab.

**Assets** (`assets/`) — `logomark.svg`, `logo-wordmark.svg`.

---

## Caveats
- **Fonts are loaded from Google Fonts CDN** (`@import` in `tokens/fonts.css`), so the compiler reports 0 self-hosted `@font-face`. To self-host, drop the `.woff2` files into `assets/fonts/` and replace the imports with `@font-face` rules. _Send the font files if you have a licensed copy._
- **Icons are Lucide via CDN** — a substitution, since no icon set was provided.
- **The logomark is an original mark** created for this system (no prior logo existed). Easy to revise.
