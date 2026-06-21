---
name: prtracker-design
description: Use this skill to generate well-branded interfaces and assets for prtracker, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `readme.md` — the design guide: product context, content voice, visual foundations, iconography, full file index. **Start here.**
- `styles.css` — single CSS entry point; link it and you get every token + the webfonts. Imports `tokens/*.css`.
- `tokens/` — colors (dark + light themes, PR states, diff colors), typography, spacing, elevation, fonts.
- `components/` — React primitives (`forms/`, `display/`, `overlay/`). Each has a `.jsx`, a `.d.ts` props contract, and a `.prompt.md` usage note.
- `ui_kits/prtracker/` — the full desktop app recreation (PR list → detail → diff viewer). The best reference for how the pieces compose.
- `slides/` — branded 1280×720 slide templates.
- `guidelines/*.card.html` — foundation specimens (color/type/spacing/brand).
- `assets/` — logomark + wordmark SVGs.

## Defaults that make output look like prtracker
- Dark theme first; blue accent used sparingly; everything else neutral slate.
- Geist for UI, JetBrains Mono for any identifier (repo, branch, version, diff stat, cost).
- PR state = color: open green, merged purple, closed red, draft grey.
- Lucide icons (git-family leads); `sparkles` marks Claude/AI moments. No emoji.
- Sentence case copy; lowercase `prtracker` wordmark; name the two pillars "What this PR does" and "Suggestions".
