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

### 3. Write the note `learn/notes/<name>.md`

Use the template in `learn/_TEMPLATE.md`: key ideas (<=7), concrete examples with numbers, where it applies (project/folder), open questions, verdict per idea (skill / artifact / hindsight / drop). Write in Vietnamese, keep technical terms in English.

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

Topic skills (one per topic, grow over time): motion -> `ui-motion-craft` (micro-interactions) / `cinematic-scroll-motion` (scroll-driven); typography, layout-spacing, color-systems, accessibility, ux-patterns -> create as `ui-<topic>` on first real content. Skill text = imperative rule + why; cite source in a `## Sources` list at the end; no session narration.

### 6. Hindsight

- One `hindsight_retain` per idea cluster, 1-3 sentences, Vietnamese OK, include the source name.
- `context`: `ui-ux learning`; `tags`: `["ui-ux", "<topic>", "<source-slug>"]`; `occurred_at`: date learned.
- Retain a final summary: what was learned, which skill/repo paths changed.

### 7. Close out

1. Move inbox file -> `learn/done/`, add row to `learn/README.md` table (source, date, became what).
2. New UI/UX skill -> add to `skills/EXPORT_LIST.txt`; run `bash tools/export-skills.sh` (must say `privacy scan: clean`).
3. `git add` + commit locally; never push. Give Khoi title + description for GitKraken.
4. Delete temp files in `$TMPDIR/<slug>/`.
5. Report to Khoi: learned (bullets), saved where (paths, skill names), not verified, suggested use in current projects.

## Pitfalls

- Summarising from title/caption only. Read or transcribe the whole thing; reels often put the real tips in on-screen text, not voice.
- Reading a parameter off a downscaled contact sheet. Sheets are for layout; take one full-resolution frame and pass `vision_analyze(region=[...])` for the band with the numbers, then re-read the value on the zoom before writing it into a skill. A misread `0.95`/`0.96` or `+40`/`+60 ms` becomes a rule that later work obeys.
- Creating one skill per video -> dozens of tiny overlapping skills. Merge into topic skills.
- Copying a stat or rule from a creator as fact. Verify or tag `chưa kiểm chứng`.
- Committing source files with copyright while repo is public.
- Forgetting the export step: repo `skills/` then lags behind Hermes.
