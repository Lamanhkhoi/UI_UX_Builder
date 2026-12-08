---
name: ui-ux-learning-intake
description: "Use when Khoi gives UI/UX material to learn from."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
metadata:
  hermes:
    tags: [learning, ui-ux, knowledge, hindsight, repo]
    related_skills: [ui-ux-builder-toolbox, ui-motion-craft, cinematic-scroll-motion, youtube-content, blocked-page-recovery, pdf]
---

# UI/UX learning intake

Turn a source Khoi hands over (file, link, video, reel, slide photo) into knowledge stored in **three places**: a Hermes skill (how to do it), Hindsight (short facts), and the UI_UX_Builder repo (notes + reusable artifacts).

## When to Use

- Khoi says "học cái này", "lưu lại", "cho bạn học", or drops a design doc/video/link without another task.
- A source is attached while discussing typography, layout, color, motion, accessibility, UX patterns.
- Not for client project data (that goes to `projects/<name>/private/`, see `ui-ux-builder-toolbox`).

Also load `ui-ux-builder-toolbox` (repo layout, privacy, export rules).

## Procedure

### 1. Intake (repo `C:\UI_UX_Builder\UI_UX_Builder`)

- Name: `YYYY-MM-DD-<topic-slug>`. Create `learn/inbox/<name>.md` with source URL/path, author, type, date, licence/copyright status.
- Copy the original file into `learn/inbox/` ONLY if it is Khoi's own or openly licensed and small (<5 MB). Never commit videos, paid courses, books, or full copyrighted text while the repo is public: store link + own notes.

### 2. Read the whole source before summarising

| Source | How |
|---|---|
| PDF / DOCX / PPTX / XLSX | `read_file` (auto-extracts). Scanned PDF -> `pdf` skill OCR |
| Web page | `web_extract`; login/403/paywall -> `blocked-page-recovery` |
| YouTube | `youtube-content` skill (transcript) |
| Facebook reel / other video | `yt-dlp` download, `whisper-ctranslate2` for voice, `ffmpeg` frames, `vision_analyze` + `region` for on-screen numbers — exact commands and failure modes in `references/media-extraction.md` |
| Facebook `/share/...` links | Usually HTTP 422 login wall. Needs `browser_exec local=true` with Edge fully closed (ask Khoi first) |
| Image / slide photo | `vision_analyze`, crop with `region` for small text |

Record location for every idea: page, heading, or timestamp `mm:ss`. If part of the source could not be read, say which part.

### 3. Write the note `learn/notes/<name>/`

Each note is a **folder**, not a lone `.md`: `README.md` (from `learn/_TEMPLATE.md`) + runnable code for every idea that can be expressed in code. Key ideas (<=7), concrete examples with numbers, where it applies, open questions, verdict per idea. Vietnamese prose, technical terms in English.

### 3b. Code: every code-able idea ships a runnable demo

- `demo.html`: single file, opens by double-click, no build step, no CDN required unless the idea needs a library (then pin the version). Uses role variables from `colors/<palette>/tokens.css` when styling. Has a `prefers-reduced-motion` branch for anything that moves. Comments in Vietnamese next to the key numbers (duration, easing, spacing) explaining *why*.
- Add `Component.jsx` (React + Tailwind/motion) only when the idea is a component Khoi will reuse in a React project.
- One demo can show several related ideas side by side (e.g. 10 motion tips = 10 panels in one page) - easier to compare than 10 files.
- Verify by running it: browser check (tab brought to front for rAF), `bash tools/screenshot.sh demo.html preview.png 1280 800`, and 375px width if layout. Commit `preview.png` only if < 300 KB.
- Reusable result -> promote a copy to `animations/` / `components/` with its card; the note links to it.

### 3c. Component standard (learning batches)

- Learning is NOT applied to client projects (PHTSO) or Green Bowl unless Khoi says so explicitly. README line `Dùng ở: chưa dùng (bài học)`.
- Folder `components/<style>/<type>/<name>/`: `demo.html` + `Component.jsx` + ONE shared `styles.css` + `README.md` + `preview.png` (< 300 KB). No client tie -> style `neutral`, colours only via role variables from `colors/neutral-ink/tokens.css` (light + `[data-theme=dark]`).
- Drop heavy decoration (GSAP, canvas, three.js, mascots) unless it carries a principle worth learning.
- Many components from one source -> batches of ~4; after each batch hand Khoi the demos and wait before the next.
- Verify: all states (default/hover/focus/active/disabled, + loading/empty/error with data), keyboard, reduced motion, 375/768/1280 no horizontal overflow; breakpoints set from a measured width (navbar 598px -> 640px), never guessed; `Component.jsx` through `tools/react-check` (React 19 StrictMode, `window.__errs` must be `[]`, hover via CDP `Input.dispatchMouseEvent`); type `<img src=x onerror=...>` into inputs -> must not execute. Forms in Vietnamese -> load `ui-forms`: password rules must be Unicode (`/\p{Lu}/u`, `/\p{Ll}/u`, `/\p{N}/u`), ASCII `[A-Z]` misses "Đ" and counts "ẹ" as a symbol, so `mậtkhẩuđẹp1` wrongly passes.
- Sample data uses `@example.com` emails; the export privacy scan flags real-looking addresses.
- Large local corpora without licence -> junction into `learn/sources/<name>` (gitignored), read only, rewrite.

**Code that comes with the source** (GitHub repo, CodePen, gist, course starter):

- Clone for reading into `learn/sources/<name>/` with `git clone --depth 1` (folder is gitignored: local reference only, no bloat, no licence risk).
- Read the LICENSE before copying anything into tracked folders:
  - MIT / Apache-2.0 / BSD / ISC -> may copy, keep a header comment with source URL + licence + author.
  - No licence or unclear -> all rights reserved: read only, rewrite in our own code, cite the source.
- Source without code (video, article, reel) -> rebuild it ourselves from what is shown; header comment `Tự dựng lại từ <nguồn> mm:ss — không phải code gốc`.
- Record the source commit hash in the note so the reference stays reproducible.

### 4. Verify before it becomes a rule

- Colors -> `python tools/contrast.py`. Fonts -> render the Vietnamese test string. Motion/components -> build `demo.html`, check in browser incl. `prefers-reduced-motion`.
- Claims that can't be tested (opinions, stats without source) are tagged `chưa kiểm chứng` and never written into a skill as a hard rule.
- If the source contradicts an existing skill, note both and ask Khoi; don't silently overwrite.

### 5. Route each kept idea

| Kind | Destination |
|---|---|
| Procedure, rule, checklist, pitfall | Hermes skill - **patch the topic skill first** (search `skills_list` + repo `skills/INDEX.md`); create a new topic skill only if none fits |
| Palette / font / animation / style / component | Repo `colors/` `fonts/` `animations/` `styles/` `components/` with `_TEMPLATE.md` card + index row |
| Short fact, definition, preference, "Khoi learned X from Y" | Hindsight `hindsight_retain` |

Topic skills (one per topic, grow over time): motion -> `ui-motion-craft` (micro-interactions) / `cinematic-scroll-motion` (scroll-driven); forms -> `ui-forms`; colour/layout/visual rules -> `ui-visual-design`; pickers/scores -> `ui-selection-and-scores`; de-slopping -> `ui-anti-slop`; component corpora -> `design-reference-corpus`; typography, accessibility, ux-patterns -> create as `ui-<topic>` on first real content. Skill text = imperative rule + why; cite source in a `## Sources` list at the end; no session narration.

### 6. Hindsight

- One `hindsight_retain` per idea cluster, 1-3 sentences, Vietnamese OK, include the source name.
- `context`: `ui-ux learning`; `tags`: `["ui-ux", "<topic>", "<source-slug>"]`; `occurred_at`: date learned.
- Retain a final summary: what was learned, which skill/repo paths changed.

### 7. Close out

1. Move inbox file -> `learn/done/`, add row to `learn/README.md` table (source, date, became what).
2. New UI/UX skill -> add to `skills/EXPORT_LIST.txt`; run `bash tools/export-skills.sh` (must say `privacy scan: clean`).
3. Stage the explicit paths you touched (never `git add -A`; see `ui-ux-builder-toolbox`), commit locally, never push. Give Khoi title + description for GitKraken.
3b. When the protocol itself changes (new rule from Khoi), update all four copies together: this SKILL.md, `learn/SESSION_RULE.md` (the paste-into-other-sessions block), `learn/_TEMPLATE.md` / `learn/README.md`, and one Hindsight retain. A rule changed in only one place drifts and other sessions follow the stale copy.
4. Delete temp files in `$TMPDIR/<slug>/`.
5. Report to Khoi: learned (bullets), saved where (paths, skill names), **errors found and fixed during verification**, what is not verified, suggested use in current projects (suggestion only — do not apply it during a learning run).

## Pitfalls

- Summarising from title/caption only. Read or transcribe the whole thing; reels often put the real tips in on-screen text, not voice.
- Reading a parameter off a downscaled contact sheet. Sheets are for layout; take one full-resolution frame and pass `vision_analyze(region=[...])` for the band with the numbers, then re-read the value on the zoom before writing it into a skill. A misread `0.95`/`0.96` or `+40`/`+60 ms` becomes a rule that later work obeys.
- Creating one skill per video -> dozens of tiny overlapping skills. Merge into topic skills.
- Copying a stat or rule from a creator as fact. Verify or tag `chưa kiểm chứng`.
- Committing source files with copyright while repo is public.
- Forgetting the export step: repo `skills/` then lags behind Hermes.
- Notes that are only prose. If an idea can be coded (motion, layout, component, colour use), the note is unfinished until its `demo.html` runs.
- Copying code from a repo with no LICENSE. No licence = not allowed to reuse; rewrite and cite.
- Committing a cloned source repo. `learn/sources/` is gitignored on purpose; link + commit hash go in the note.
