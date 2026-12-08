---
name: ui-ux-builder-toolbox
description: "Use when saving work to Khoi's UI_UX_Builder repo."
version: 1.1.0
author: hermes-uiuxbuilder
license: MIT
metadata:
  hermes:
    tags: [ui-ux, repo, toolbox, export, git]
    related_skills: [ui-ux-learning-intake, client-portfolio-site, ui-motion-craft]
---

# UI_UX_Builder toolbox repo

Khoi's long-lived UI/UX toolbox: `C:\UI_UX_Builder\UI_UX_Builder` (GitHub `Lamanhkhoi/UI_UX_Builder`, branch `main`). Read its `README.md` and `CONVENTIONS.md` before adding anything.

## When to Use

- Saving any palette, font, animation, style, component, client-project artifact or learned note into the repo.
- Exporting Hermes skills into the repo's `skills/`.
- Learning from a source: also load `ui-ux-learning-intake` (it owns the learn procedure; this skill owns placement, privacy and commit rules).

## Where things go

| Artifact | Folder |
|---|---|
| Client project (discovery, IA, mockups) | `projects/<name>/01-discovery`, `02-ia`, `03-mockups`, `04-design-system` |
| Client data, decisions log, original docs | `projects/<name>/private/` (gitignored while repo is public) |
| Khoi's own products | `builder/` |
| Material to study | `learn/inbox` -> note folder `learn/notes/<YYYY-MM-DD-topic>/` (`README.md` + runnable `demo.html`) -> `learn/done`; cloned source repos in `learn/sources/` (gitignored, read-only reference) |
| Palette | `colors/<name>/README.md` + `tokens.css` (role variables, measured contrast) |
| Font card | `fonts/<name>/README.md` (license, Vietnamese test string) |
| Animation | `animations/<canonical-name>/README.md` + `demo.html` |
| Style recipe | `styles/<name>/README.md` - points to colors/fonts/animations, never copies them |
| Component | `components/<style>/<type>/<name>/` = `README.md` + `demo.html` + `Component.jsx` + one shared `styles.css` (both demo and JSX load it) + `preview.png` (< 300 KB). Library components with no client use `components/neutral/` + `colors/neutral-ink/tokens.css` (role variables, light + `[data-theme=dark]`) |
| Reusable files | `templates/`; shared scripts in `tools/` |

Every new library item: copy the folder's `_TEMPLATE.md`, then add a row to the parent README index.

## Rules

- Repo is PUBLIC (will become private). Never commit client personal data, screenshots of other sites, paid fonts, or video files. Making it private later does not undo exposure.
- Skills: Hermes profile is the source of truth. After patching a UI/UX skill, run `bash tools/export-skills.sh` (privacy scan + regenerates `skills/INDEX.md`). Whitelist in `skills/EXPORT_LIST.txt`; project-internal skills (greenbowl-feature-work) wait until private.
- Measure contrast with `python tools/contrast.py --table ...` before writing any colour claim.
- Third-party skills: read the vendor LICENSE before exporting one. MIT frequently covers the instructions/code but carves out `examples/` and `media/` (© the vendor, "use in sites you build" only) — those must not enter the public repo. Record the exclusion as a comment block in `skills/EXPORT_LIST.txt` next to the skill name so a later session does not add it back.
- Commit locally only; give Khoi a title + description for GitKraken. Never push.
- Stage explicit paths (`git add learn/README.md skills/ ...`), never `git add -A` / `git add .`: a parallel session's untracked folders get swept into your commit. If it happened, `git reset --soft HEAD~1`, `git restore --staged <their paths>`, recommit, and tell Khoi which folders you left untouched.
- Keep Hermes skill files LF. The `patch` tool can rewrite a SKILL.md with CRLF on Windows, which makes the next export show a whole-file diff; after patching a skill, normalise it to LF (Python with a `C:/...` path) before `export-skills.sh`, then re-run the export and confirm `git status` is clean for that skill.
- `.gitattributes` keeps `*.sh` LF; core.autocrlf is on.
- Learning batches stay out of client projects unless Khoi says to apply them: README `Dùng ở:` = "chưa dùng (bài học)".
- Verify every `Component.jsx` with `tools/react-check` (`npm install` once, `node build.mjs entries/<name>.jsx`, open `out/<name>/index.html`, `window.__errs` must be `[]`). Entries import via `@repo/...`.
- Responsive thresholds come from measurement: measure the full component width at desktop, set the container-query breakpoint just above it, then re-measure at 375 / 672 / 768 / 1280. Do not write widths into a README before measuring them.

## Pitfalls

- rAF count-up: take the start time from the first rAF timestamp and clamp t to [0,1]; using `performance.now()` at call time gives negative numbers.
- Headless Chrome `--dump-dom`/`--virtual-time-budget` does not run rAF animations; browser_exec tabs start hidden (rAF ~1/s). Use `cdp('Page.bringToFront')` + `Emulation.setFocusEmulationEnabled` before measuring motion; emulate reduced motion with `Emulation.setEmulatedMedia`. To drive a pointer demo from the test, dispatch synthetic `PointerEvent`s — `setPointerCapture` throws on a pointerId that is not live, so wrap that call in `try/catch` in the demo or the handler dies silently.
- A second Hermes session can commit to this repo while you work. Run `git log --oneline -3` and `git status --short` immediately before staging, and re-read any README/index you are about to patch — the copy loaded at the start of the task may already have been rewritten by that commit.
- React ignores `el.dispatchEvent(new PointerEvent('pointerenter'))` (it listens to `pointerover` at the root). Test hover on React builds with CDP `Input.dispatchMouseEvent type=mouseMoved` at the element centre.
- Large source corpora that must not be committed (no licence) can be linked into `learn/sources/<name>` with a Windows junction (`powershell New-Item -ItemType Junction`); `cmd mklink /J` from Git Bash silently did nothing.
- `$TMPDIR` in Git Bash may resolve to the system Temp, not the Hermes scratch dir; `write_file` and `terminal` then disagree on paths. Use explicit `C:/Users/Admin/AppData/Local/hermes/profiles/uiuxbuilder/cache/scratch/...` paths.
- Don't record unverified history in font/colour cards (e.g. why a font was switched); write "reason not recorded" instead.
