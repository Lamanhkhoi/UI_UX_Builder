---
name: ui-ux-builder-toolbox
description: "Use when saving work to Khoi's UI_UX_Builder repo."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
---

# UI_UX_Builder toolbox repo

Khoi's long-lived UI/UX toolbox: `C:\UI_UX_Builder\UI_UX_Builder` (GitHub `Lamanhkhoi/UI_UX_Builder`, branch `main`). Read its `README.md` and `CONVENTIONS.md` before adding anything.

## Where things go

| Artifact | Folder |
|---|---|
| Client project (discovery, IA, mockups) | `projects/<name>/01-discovery`, `02-ia`, `03-mockups`, `04-design-system` |
| Client data, decisions log, original docs | `projects/<name>/private/` (gitignored while repo is public) |
| Khoi's own products | `builder/` |
| Material to study | `learn/inbox` -> note in `learn/notes` -> `learn/done` |
| Palette | `colors/<name>/README.md` + `tokens.css` (role variables, measured contrast) |
| Font card | `fonts/<name>/README.md` (license, Vietnamese test string) |
| Animation | `animations/<canonical-name>/README.md` + `demo.html` |
| Style recipe | `styles/<name>/README.md` - points to colors/fonts/animations, never copies them |
| Component | `components/<style>/<type>/<name>/` |
| Reusable files | `templates/`; shared scripts in `tools/` |

Every new library item: copy the folder's `_TEMPLATE.md`, then add a row to the parent README index.

## Rules

- Repo is PUBLIC (will become private). Never commit client personal data, screenshots of other sites, paid fonts, or video files. Making it private later does not undo exposure.
- Skills: Hermes profile is the source of truth. After patching a UI/UX skill, run `bash tools/export-skills.sh` (privacy scan + regenerates `skills/INDEX.md`). Whitelist in `skills/EXPORT_LIST.txt`; project-internal skills (greenbowl-feature-work) wait until private.
- Measure contrast with `python tools/contrast.py --table ...` before writing any colour claim.
- Commit locally only; give Khoi a title + description for GitKraken. Never push.
- `.gitattributes` keeps `*.sh` LF; core.autocrlf is on.

## Pitfalls

- rAF count-up: take the start time from the first rAF timestamp and clamp t to [0,1]; using `performance.now()` at call time gives negative numbers.
- Headless Chrome `--dump-dom`/`--virtual-time-budget` does not run rAF animations; browser_exec tabs start hidden (rAF ~1/s). Use `cdp('Page.bringToFront')` + `Emulation.setFocusEmulationEnabled` before measuring motion; emulate reduced motion with `Emulation.setEmulatedMedia`.
- Don't record unverified history in font/colour cards (e.g. why a font was switched); write "reason not recorded" instead.
