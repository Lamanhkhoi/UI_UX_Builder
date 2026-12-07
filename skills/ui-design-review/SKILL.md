---
name: ui-design-review
description: "Use when critiquing UI mockups or an app's UI/UX."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [design, review, accessibility, glassmorphism, ui-audit]
    related_skills: [web-design-guidelines, greenbowl-feature-work]
---

# UI design review (mockups + live app)

Measure, screenshot, cite rules. Distilled from anthropics/skills `frontend-design`, vercel-labs `web-interface-guidelines` (command.md), Leonxlnx `taste-skill` (browser check at 3 widths, fail on slop), nextlevelbuilder `ui-ux-pro-max-skill`, and NN/g "Glassmorphism: Definition and Best Practices".

## When to Use
- "Đánh giá / kiểm tra UI mẫu", "UI này có vấn đề gì", comparing a teammate's HTML mockups against the real app.
- Heuristic evaluation to a fixed rubric (Nielsen's 10 heuristics + severity 1–4, e.g. a UX course assignment): `references/heuristic-evaluation.md` plus the section below.
- Not for implementing a redesign (mockup-first flow lives in the project skill).

## Procedure
1. **Inventory**: list files, size, `<title>`, fonts loaded (grep `fonts.googleapis` `family=`), counts of `backdrop-filter`, `blur(`, `@keyframes`, `infinite`, gradients, `prefers-reduced-motion`. A huge single HTML with hashed classes (`_name_xxxxx_1`) is a saved build snapshot, not source.
2. **Screenshot** every file at 1440 and 390 (CDP `Emulation.setDeviceMetricsOverride` + `Page.bringToFront` + `Page.captureScreenshot`). Look at each image yourself; crop regions to read small text.
3. **Measure** with `scripts/measure.js` (evaluate in page): text nodes, contrast below WCAG AA, text <12px, font-size histogram, elements with backdrop-filter, infinite animations, mobile scrollWidth.
   - Contrast ignores `background-image`: white text on gradient buttons reports ~1:1 — discard those as false positives.
4. **Fonts × language**: for Vietnamese UIs query `https://fonts.googleapis.com/css2?family=<Font>` with a desktop Chrome UA and check for the `/* vietnamese */` subset. Missing subset → stacked diacritics render detached ("thuâ`n") in display serifs, or glyphs silently fall back per-letter. Be Vietnam Pro, Playfair Display, Plus Jakarta Sans have it; Instrument Serif and DM Sans do not.
5. **Content fit**: check copy/features against the real product (template leftovers from other domains, features not in spec such as stories/hashtags/follow, brand name/palette drift).
6. **Report**: verdict → evidence images → issues grouped (eye strain/motion · readability · fonts · content/scope · layout/density · mobile) with file + numbers → what to keep → concrete direction. State what was measured vs only eyeballed, and list "chưa xác nhận" items separately instead of asserting them.
   - Whole-app review (logged in): severity buckets Nặng / Vừa (consistency across app) / Vừa (per page, as a table page · problem) / data-not-UI (test rows that make the app look bad) / unconfirmed; tag each with owner so the user can forward other members' items.
   - If you correct an earlier claim (e.g. a harness artifact mistaken for a bug), say so explicitly at the top.

## Formal heuristic evaluation (Nielsen 10 + severity 1–4)
For inspection deliverables (course assignment, audit report) rather than redesign briefs — the surrounding submission flow (section labels, rubric mapping, docx+PDF record, personal-data placeholders) lives in `coursera-peer-graded-assignments`:
1. **Fix the scope in writing** — URLs/screens, viewport sizes, account state. If you cannot authenticate (no vault entry, and creating an account is not allowed), inspect the public journey and put the limitation in the report; never invent behind-login findings.
2. **Probe on purpose**, not by scrolling: empty and malformed form submits, an unmatched search string, a filter with no matches, an unknown URL, and the help system from header → footer → in-modal → FAQ. This is where severity-3 findings live.
3. **Evidence, not adjectives** — quote the exact on-screen string from `document.body.innerText`, and measure: panel px vs viewport, count of interactive elements under 24×24 px via `getBoundingClientRect`, chip/badge state after a filter, the URL param that proves a reload. A finding with no string and no number is an opinion.
4. **One cropped screenshot per finding**, caption names the issue number it supports.
5. **Two deliverable shapes** — the ranked table (audit, course Assignment 1) or 5–10 findings-only blocks: `Finding N.` / `Severity: x/4` / `Heuristic violated:` / `Where:` / two paragraphs / outlined crop / suggestion (streamlined brief). Both quote Nielsen's own definition of each heuristic with the NN/g pointer; paraphrasing his words as your own is what graders and reviewers call out.
6. **Submission gate** — for the ranked-table assignment the table itself must start on page 1: a cover or scope page in front reads to a grader (or an LMS text preview) as "no table here", and has already failed a submission whose table began on page 2. Title ≤3 lines, scope/method/limits *after* the table, and verify the shipped PDF's text layer (`pymupdf` `get_text()` must contain the header row and every row number) instead of trusting the source doc.
Table columns, severity wording, per-screen probe list, findings-only block layout, crop recipe and the usual severity-3 patterns: `references/heuristic-evaluation.md`.

## Rules to check (short)
- Palette independence: a new app must not inherit another of the user's projects' brand colours (Green Bowl green is the usual offender); re-using them reads as "you recycled my other project" and is a failure item. Reading-heavy study/document UIs default to warm paper (aged cream surface, sepia ink, amber accent) with a light and a dark variant, not a SaaS blue/green dashboard.
- Glass: only for overlays above busy content; text on glass must pass 4.5:1 on every backdrop; more blur > less; let users reduce transparency. Glass cards on a flat page add nothing but haze.
- Motion: no infinite ambient motion behind reading content; honor `prefers-reduced-motion`; animate transform/opacity only; one orchestrated moment beats scattered effects.
- Generated-design tells: identical rounded cards everywhere with the same soft shadow, gradient washes, ALL-CAPS tracked eyebrows over every block, `A · B · C` meta strings, `→` appended to links, mono font for small labels, accenting one word in a headline.
- Type: body ≥14–16px, meta ≥12px; ≤2 families; line length <80ch; tabular-nums for numbers.
- Spend boldness in one place; remove one accessory.

## Pitfalls
- The Hermes browser prefixes tab titles with an emoji marker (e.g. "🐴"). Read `index.html` `<title>` / `document.title` setters in code before calling a title inconsistent.
- Logged-in review: never use passwords pasted in chat. `browser_vault list`; if empty, `save_login` may return `prompt_unavailable` — then ask the user to add the login in Desktop → Settings → Passwords & Logins (origin must match, e.g. `http://localhost:5173`) or `hermes vault add`, and continue with public pages/research meanwhile.
- Concrete layout anchors (Cookpad VN, Bluesky, Mastodon, shadcn dashboard): `references/layout-references.md`.
- The local browser daemon can restart mid-review (WinError 10061 / port PermissionError); the fresh profile drops localStorage, so re-login via `browser_vault fill` and re-check `auth_user.role` before trusting any capture.
- Logged-in review flow: `fill_input` the email, `browser_vault fill <handle>`, click submit, then loop pages × widths with `scripts/measure.js`, saving JPEGs per page. View only; never click approve/delete/post on a shared DB.
- Why real products over Dribbble: shots are single-frame concepts without real data, empty/error states, responsiveness or accessibility; use Dribbble only for mood/colour, and real products (or Mobbin/Page Flows) for layout and flows.
- Full-page captures (`captureBeyondViewport`) make sticky `100vh` sidebars look cut off at the viewport height and can stretch `min-height:100vh` gaps — not real bugs; confirm in a normal viewport shot. They also never scroll, so IntersectionObserver infinite-scroll feeds show only the first page with blank space below: before reporting "feed shows 1 post", `window.scrollTo` in steps, wait, and recount items.
- Mobile shots need CDP device emulation; headless Edge cannot render windows narrower than ~500px.
- `Page.captureScreenshot` can time out (5 s default) while a heavy page is compositing: retry in a loop with `response_timeout=20-25`, and call `ensure_real_tab()` once before the loop. Re-navigating instead throws away the state you were about to capture.
- Ending a review: don't close with "pick option A/B/C" described in words — offer (or directly build) rendered mockups of each option; see `frontend-prototype-sync/references/mockup-before-code.md`.
- Don't present contrast counts without discarding gradient-button false positives.
- Read only README/star counts of reference repos unless you actually opened their UI — say so.
- A zero-match search that renders unrelated results with no "no results" copy is a severity-3 finding, not a relevance nit — run one deliberately garbage query; the same fake-success pattern hides behind "AI suggested" filter chips.
- Sticky site headers bleed into CDP `clip` captures that start above the header: scroll so the clip sits below it rather than cropping afterwards. Size outline boxes by `im.width / css_width`, not by the clip `scale` — `deviceScaleFactor=2` already doubles it again.
- Live copy drifts mid-review (promo banners, dated offers rotate). Re-load and re-read the exact string right before writing; evidence that no longer reproduces belongs in a secondary "other issues" list, never in the main findings.
- A control is not dead until you click it: icon-only buttons leave no text in their container's `innerText` (SVG or pseudo-element glyph) and collapsed siblings sit at `display:none`, so "only one label is visible" proves nothing. Click it and read `aria-label` / `aria-expanded` before writing "cannot be opened" — a false non-functional claim is the one error a reviewer can check in a single tap.
- Below-the-fold chrome lazy-renders: a footer read at scrollY 0 reports only its accordion headers and links with empty text. Scroll to it, wait a beat, then re-read `innerText` and the link rects before asserting that a link is unlabelled, hidden or collapsed.
- Do not rate an overlay 3 by feel: report its measured width/coverage and whether it can be dismissed, otherwise rate 2.
- Annotated crops: a label bar drawn above its outline lands on the next line of UI text and hides the evidence it points at. For dense crops draw the outline only and explain it in the caption; when a label is unavoidable, place it below the box and re-render the page to confirm nothing is covered.
- Portrait screenshots (390×844 phone captures) sized by width overrun the page — 4.6 in wide makes a figure about 10 in tall. Crop to the band that carries the issue (header plus breadcrumb, or the control plus its label) before embedding, and size the rest by height.
