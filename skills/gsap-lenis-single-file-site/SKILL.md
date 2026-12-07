---
name: gsap-lenis-single-file-site
description: Use when building single-file GSAP/three.js scroll sites.
version: 2.1.0
author: Hermes (greenbowl profile)
license: MIT
metadata:
  hermes:
    tags: [gsap, lenis, threejs, webgl, scrolltrigger, single-file, i18n, qa, lighthouse, portfolio]
    related_skills: [claude-design, gpt-taste, dogfood]
---

# Single-file scroll site (GSAP / three.js) — build + QA

## When to Use
- A brief asks for one `index.html` (inline CSS/JS, CDN libs) with GSAP / ScrollTrigger / SplitText / DrawSVG and Lenis.
- Multi-page inside one file (hash router), bilingual copy (EN/VI), editorial or Awwwards-style motion.
- Any request to QA such a site: screenshots at 1440/390, console/404, route back/forward, reduced motion, Lighthouse.
- A single-file **three.js / WebGL** scroll page (3D object pinned over canvas-drawn sections, shader wipe, transmission glass): same skeleton, stack notes and pitfalls in `references/threejs-webgl-scrollpage.md`.

Files in this skill:
- `scripts/qa_harness.py`: browser_exec QA helpers (error hook, viewport, hard reload, health check, route x language matrix, screenshot sheets, line counter). Tested.
- `references/brief-checklist.md`: turn a long brief into a traceable checklist + honest final report template.
- `references/image-sourcing.md`: time-boxed stock image workflow + Unsplash IDs already verified by eye.
- `references/mobile-perf.md`: why mobile Lighthouse lands near 68 with this stack, and the levers to try.
- `references/palette-variant.md`: re-skin an existing build with a client palette (Canva link -> exact hex -> contrast-driven roles -> scripted variant file).
- `references/showcase-batch.md`: build 2-3 demo sites in parallel with subagents, verify them, and wrap them in a hub page.
- `references/threejs-webgl-scrollpage.md`: the WebGL variant — pixel-accurate design frame, lathe/transmission glass bottle, cap-height canvas+DOM text, wipe shader, contact-sheet verification loop.
- `scripts/strip_for_publish.py`: strip comments and report AI-trace words before publishing.

## Workflow (gates, not suggestions)
1. **Checklist first.** Before any code, extract every hard requirement from the brief into `_qa/checklist.md` (see `references/brief-checklist.md`). Flag conflicting constraints up front (e.g. a mandatory preloader + 5 CDN libs vs "Lighthouse mobile 85+") and say which one wins, or ask.
2. **Assets time-box.** Max ~4 tool calls for imagery. Follow `references/image-sourcing.md`; if a required subject (e.g. sewing line) is not verified by then, use the closest verified image, mark it `/* REPLACE */`, and list it as a gap. Do not keep guessing IDs.
3. **P1 skeleton** with marker comments (`/* @@CSS_HOME@@ */`, `<!-- @@TPL_HOME@@ -->`, `/* @@EN_MORE@@ */`, `/* @@RENDER@@ */`, `/* @@MOTION@@ */`). Insert each phase with a small Python script (`s.replace(marker, text + '\n' + marker)`); strip markers at the end (`grep -c '@@'` must be 0).
4. **Gate after every phase:** extract the last inline `<script>` and `node --check` it; serve with `python -m http.server`; run `qa_health()` + one screenshot sheet of the new sections. Fix before the next phase.
5. **P5 responsive + reduced motion** in the same pass: every pinned/horizontal block needs both a mobile layout AND a reduced-motion layout.
6. **P6 QA** with `scripts/qa_harness.py` (matrix, sheets, reduced motion, menu focus trap, form submit, file://, Lighthouse desktop+mobile).
7. **Re-measure after the last fix.** Any number in the final report must come from a run made after the final edit. If a fix was not re-measured, say so explicitly.

## Architecture that worked
- Pages as `<template id="tpl-x">`; hash router; `?type=` params parsed from the hash; same-page param change handled without remount.
- Per page: `gsap.context` + `gsap.matchMedia`, a `PAGE` object holding `splits`, `cleanup`, `onLang` callbacks. Route change: wipe in, `teardown splits`, `cleanup`, `mm.revert()`, `ctx.revert()`, `lenis.scrollTo(0,{immediate:true,force:true})`, mount, init, `ScrollTrigger.sort(); refresh()`, wipe out.
- Pinned triggers get `refreshPriority: 1` (generic reveals are created first).
- App code runs on `DOMContentLoaded` (inline scripts ignore `defer`; deferred CDN libs run before DOMContentLoaded). Guard `HAS_LIBS` and render static if a CDN fails.
- Header hide/show + progress rail driven from `lenis.on('scroll')`, never `window` scroll listeners.
- Language switch: fade out, `teardown()` every split, swap strings + `lang`, rebuild splits inside `PAGE.ctx.add`, `ScrollTrigger.refresh()`, fade in. Numbers re-format via `onLang` callbacks (2,000 vs 2.000).
- Lists built from `SAMPLE` + I18N keys by index (`data-i18n="x.items.3.title"`), so EN/VI stay key-identical.

## Pitfalls (each cost a debugging round)
- SplitText 3.13 default `aria:'auto'` puts `aria-label` on `<p>/<span>` -> Lighthouse `aria-prohibited-attr`. Use `aria:'none'`.
- Line masks with `padding-block` + negative `margin-block` change height (sibling margins collapse) -> CLS when reverting. Use top-only `padding-top:.16em; margin-top:-.16em`, animate `yPercent:120`.
- Split the hero `h1` as one element; splitting inline child spans separately re-flows lines on mobile (CLS).
- Revert line splits `onComplete` (resize-safe); keep a split registry with teardown/build.
- `.media` wrappers that are `<span>` need `display:block`, else aspect-ratio collapses and lazy images never load.
- Footer jumps when `<main>` mounts after boot -> CLS ~1.0. `#main{min-height:100dvh}` and hide footer during `is-loading`.
- Always add a failsafe `setTimeout(() => html.classList.remove('is-loading'), 4000)` and wrap boot in `try/catch/finally` with `playIntro()` inside `finally`; otherwise one exception leaves the page invisible or the hero masked.
- **Scroll restoration kills the boot.** F5 while scrolled deep: the browser restores scroll before boot, `ScrollTrigger.create` throws inside `gsap.context` (`reading 'pin'`), the page's motion stops halfway and the hero h1 stays masked at `yPercent:120`. Fix: `history.scrollRestoration='manual'` in the `<head>` inline script (DOMContentLoaded is too late), `window.scrollTo(0,0)` before the first mount, and wrap each MOTION block in a `safe(label, fn)` try/catch that logs `[motion] label`. Test with `qa_reload_from_scrolled()`.
- Play intro line reveals directly in `playIntro()`, not via a callback at time 0 of a paused timeline.
- Third-party CSS via `media="print" onload="this.media='all'"` + `<noscript>`; wait for `document.fonts.ready` capped at ~1s before splitting.
- Parallax images must be taller than the frame (`position:absolute; height:112%`).
- Hover zoom on an image GSAP also scales: zoom a wrapper (inline transform wins).
- Anything left at low opacity (word scrub at 15%, timeline items at 25%) fails axe contrast. Dim only when approaching the viewport, or animate `y` only.
- Reduced motion: pinned horizontal tracks must become vertical lists, or items are clipped.
- Mobile headline line limits: measure with `qa_lines()` per language; VI and EN wrap differently. Inline the line spans (`display:inline`) below 768px.
- Unsplash `srcset`: rewrite `w=` to 640/1000/1600 and set per-slot `sizes`; preload the hero with `imagesrcset`.
- Pixel-accurate overlays: absolutely positioned `h1/h2/p` still take the UA `margin-block` into their offset (an `h2` lands ~150px low at large font sizes) — reset `margin:0;padding:0` in the absolute class before blaming the maths.
- Cap-height text placement must come from canvas metrics (`measureText().fontBoundingBoxAscent/Descent`, `actualBoundingBoxLeft/Right`), never `Range.getBoundingClientRect` — a Range reports the line box, so `h/2` is `fontSize/2` and the text sits high by `(fs - cap)/2`. Using one metrics source for canvas and DOM keeps both layers registered on resize.

## Tool quirks (Hermes environment)
- Every browser_exec call is a fresh interpreter and may get a fresh CDP session: re-exec the harness AND call `qa_setup()` at the top of every call that navigates. `qa_health()` now reports `NO HOOK` instead of a fake-clean `errs: []`. Never trust an empty error list without `hook: True`.
- If the CDP socket drops (`no close frame received or sent`), call `ensure_real_tab()` and rerun only the unfinished part.
- An intermittent visual bug that disappears on re-shoot is still a bug: reproduce it (vary scroll position, cache, viewport) before moving on.
- Load the harness with `exec(open(path).read())` inside browser_exec. Functions in workspace `agent_helpers.py` cannot see `js`/`cdp` (NameError).
- `Page.addScriptToEvaluateOnNewDocument` accumulates per CDP session: hooks must be idempotent (`var` + `window.__qaHook` guard). A `const` hook registered twice throws a SyntaxError that looks like a site bug.
- localStorage/sessionStorage access needs a real origin: navigate first, then set storage, then hard reload.
- `location.reload()` served stale HTML after edits; use `cdp('Page.reload', ignoreCache=True)`.
- The harness prefixes the tab title with a horse emoji; not a site bug (grep the file for emoji instead).
- Header selectors: use ids (`#header`), not guessed class names.
- Tool output masks phone numbers (`tel:+849****0837`), even inside repr() and tracebacks. It is display-only: check the real file by counting digits before "fixing" it, and never put a masked literal in a replace script.
- Headless `chrome --screenshot` CLI captures mid-animation/blank states; use the harness for review screenshots.
- Lighthouse: ~60-90 s per run; keep <= 4 runs per terminal call (600 s foreground cap; longer is auto-backgrounded and `process wait` clamps at 180 s).
- Clean `_qa/` at the end: keep `screens/`, `lighthouse/`, delete thumbnails and phase scripts.
- Kill background `http.server` processes with `process_manage` action=kill on the session id; `taskkill //PID` from git-bash fails on argument parsing. Without process_manage, `MSYS_NO_PATHCONV=1 taskkill /F /PID <pid>` works — but the listening PID is the python child, not the shell session PID: get it from `netstat -ano | grep ':PORT' | grep LISTENING`.
- `capture_screenshot()` reuses one temp path: copy each shot to a distinct filename or the earlier frames are silently overwritten.
- An occluded local tab stalls rAF (~0 fps, screenshots show stale frames and working features look broken). `cdp('Page.bringToFront')` fixes it; confirm by sampling a frame counter twice, 2 s apart.

## Publishing a build (client-facing repo)
Khoi pushes with GitKraken (no CLI): prepare the repo folder locally, never push yourself, and finish with a commit title + description to paste plus the GitHub Pages steps (Settings > Pages > main / root) and the resulting URL.
1. **Export, do not edit the working copy.** Write the published file into the repo folder with a script; keep the build folder (`PROMPT.md`, `_qa/`) as the backup. Ship only `index.html`, `README.md`, and needed assets. Delete agent leftovers (`_ref/`, `shots/`, preview PNGs) from every demo folder.
2. **Strip AI traces:** run `scripts/strip_for_publish.py SRC DST` (removes CSS/JS/HTML comments, `//` lines only where quotes are balanced, reports leftover marker words). Rename placeholder-sounding identifiers (`SAMPLE` -> `DATA`). Then `node --check` the extracted inline script. Marker-word hits for `placeholder` (input attribute) and `replace` (`String.replace`) are legitimate code; read the hit lines before deleting anything.
3. **Facts about a real person:** replace invented facts with public ones (LinkedIn, university articles) and list every remaining invented number for the client to confirm.
4. **Self-host hotlinked media** (MotionSites CloudFront, image proxies): download to `<demo>/media/`, rewrite URLs, drop the now-useless `preconnect`. A demo shown live must not depend on a third party keeping the file. `html.unescape()` URLs taken from markup before fetching (`&amp;` gives 403).
5. **og:image must be absolute** (`https://<user>.github.io/<repo>/...`); relative paths break link previews in Zalo/Messenger. Decide the repo name first and tell the user to use exactly that name.
6. **Re-verify after export:** serve the repo folder, rerun `qa_health()` per route at desktop and mobile (videos `readyState` 4), and grep for em/en dashes.

For a set of demos shown together (parallel build + hub page), follow `references/showcase-batch.md`.
For a multi-page React + Vite client portfolio (and client asset handling: logos, CV PDF, palette contrast), use `client-portfolio-site`.
