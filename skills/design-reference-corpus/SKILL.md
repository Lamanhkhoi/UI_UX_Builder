---
name: design-reference-corpus
description: Use before designing any UI — borrow a measured idea.
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
metadata:
  hermes:
    tags: [ui-ux, design, reference, typography, anti-slop]
    related_skills: [ui-design-review, design-taste-frontend, frontend-design]
---

# Design reference corpus (327 components, measured)

## When to use

Any time you are about to design, build or critique a landing page, hero, section or
component. Load this BEFORE writing markup. The failure mode it prevents: producing the
"plausible average" page (centered hero, 3 equal cards, Inter, `text-4xl`, `rounded-2xl`,
gradient) because no concrete reference idea was chosen.

## Where the data is

```
~/Documents/design-corpus/
  REPORT.md          measured findings + grep recipes
  components.jsonl   1 JSON line per component: lines, clamps, tracking, radii, flags
  src/components/    327 original .tsx sources (author: github.com/Kedhareswer/21stdev-my-components)
  gallery/           index.html + manifest.json + thumbs/  (browsable, filter by family)
```

Browse: double-click `~/Documents/design-corpus/Mo-thu-vien.bat` (or `gallery/index.html`).

Same folder is reachable inside the toolbox repo as `C:\UI_UX_Builder\UI_UX_Builder\learn\sources\21stdev\` (Windows junction, gitignored). **Licence: the source repo has none** (GitHub API `"license": null`, checked 2026-12-09) → read and measure only; never copy its code into the repo or a client project. Reusable rewrites live in `components/neutral/` (batch 1: pill-navbar, glass-menu, feature-accordion, stepper-form). The local copy dates from 2026-12-01 and has no `.git`; GitHub HEAD on 2026-12-09 was `6bc00df`.
The manifest is inlined so `file://` works — no server needed.

## Measured baseline (327 files, 355k lines)

| Metric | Value |
|---|---|
| Median lines per component | 828 (max 4556) |
| Uses `clamp()` | 79% |
| Negative letter-spacing | 64% (half of all tracking declarations are negative) |
| `prefers-reduced-motion` | 99% |
| `requestAnimationFrame` | 79% |
| SVG / three.js / canvas / GSAP | 74 / 41 / 38 / 15 % |
| Own CSS custom properties | 48% |
| `lorem ipsum` | 0% |
| Documented interactions per component | median 8 |

Top tracking values: -.01em, -.02em, -.025em, -.03em, -.04em.
Top line-heights: 1 (display, 144 uses), 1.5 (body), 1.1, 1.2, 1.4.
Radius is a *pair* per component (median 2 distinct values), not a full scale.

## Procedure

1. Pick a family from the vocabulary, then open 3 files in `src/components/` for that family
   (e.g. 3 preloaders). Read the motion math first — it is usually the first 60–100 lines.
2. Extract ONE interaction idea (not the palette, not the layout). Write it as one sentence:
   "the image is cut into three panels that flip and fan out as you scroll".
3. Write the 8 interactions the component will have before any markup (the corpus median is 8).
4. Set the type ramp with explicit tracking + line-height per step; display = `line-height: 1`,
   negative tracking; body = 1.5, tracking ≈ 0.
5. Only then write code, then grep the corpus for a similar family to compare line counts.

## Rules this corpus proves

- A "designed" page is ~2–4× longer than an AI skeleton. 250 lines means decisions are missing,
  not that the page is elegant.
- Design difference comes from the *idea vocabulary* (75 distinct heroes, 42 distinct preloaders),
  never from swapping the accent colour.
- Copy is written, and line breaks are chosen (`"Where an idea|meets its maker"` split on `|`).
- `prefers-reduced-motion` is table stakes, not a bonus.

## Pitfalls

- Do not copy a whole component into the user's repo: it is React + inline CSS strings and will
  fight their design system. Take the mechanic, rebuild in their tokens.
- Do not switch the gallery back to `fetch('manifest.json')` — that breaks double-click
  (`file://`). Manifest is inlined; regenerate the file instead of restoring the fetch.
- Thumbnails are 640×400 crops — judge the interaction from the source, not the picture.
