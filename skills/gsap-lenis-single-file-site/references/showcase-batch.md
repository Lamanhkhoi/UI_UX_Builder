# Showcase batch: several demo sites + a hub page

Use when the user needs 2-4 portfolio/capability demos fast (e.g. before a client meeting) and the topic is free.

## 1. Choose demos that each prove a different skill
One per row, never two of the same kind:
| Kind | Proves | Example reference (motionsites-web-builder `examples/`) |
|---|---|---|
| Cinematic marketing page | motion, scroll storytelling | freight-scroll-hero, moss-island, laptop-portfolio |
| Bright brand / e-commerce | brand, colour, cart logic | smoothie-slider, vell-lookbook |
| Product UX app (no reference) | flows, states, forms, a11y | booking flow, dashboard |
Add one real interactive component to each marketing page (tracker, cart) so it is not just a hero.

## 2. Delegate in parallel (delegate_task, one task per demo)
Children know nothing; each context must include:
- Who/why and the quality bar; visible language.
- The exact reference file path to read in full, and the skills to load (`motionsites-web-builder` as library only, this skill for the QA harness, `design-taste-frontend`).
- "Invent a fictional brand; never reuse the reference's name or copy."
- Sections to add beyond the hero, responsive to 360px, reduced motion.
- Hard rules: single `index.html`, pinned CDN versions, only media URLs from the reference/MEDIA.md verified with curl, no em/en dashes, no emoji, no comments mentioning AI/prompt/REPLACE/TODO/sample/generated, real title/meta/og/favicon.
- QA: a distinct port per child (8771, 8772, ...), harness screenshots at 1440 and 390, the concrete interactions to test, stop the server, save `preview-desktop.png` / `preview-mobile.png`.
- `output_schema` with file, qa (real numbers), known_issues; report language Vietnamese.
End the turn after dispatch; results arrive later. Expect ~20-45 min per child.

## 3. Verify yourself (child reports are self-reports)
- Grep each file for dash characters and trace words; read the hit lines (false positives: input `placeholder`, `.replace(`, quotes containing "QA").
- Remove child leftovers (`_ref/`, screenshot folders).
- Self-host media (see SKILL.md Publishing step 4).
- Serve the showcase root and run `qa_health()` for every page at desktop and mobile; check `video.readyState`.
- Look at each preview image before using it.

## 4. Hub page (`index.html` at the showcase root)
- Convert previews to WebP thumbnails with PIL (desktop 1200x750 crop from top, mobile 420x900), store in `assets/`, delete the large PNGs.
- Layout: short intro headline, then one row per project: number, title, 2-line description, tags, a "Try it" hint (the exact interaction to show), button; media = desktop shot with a phone frame overlapping its corner. Alternate media side per row; collapse to one column below 860px with media first.
- Include the client project (link to its own Pages URL) as row 01. Footer states that demo brands are fictional.
- IntersectionObserver reveals only, reduced-motion safe; no libraries.
- README with a project table and the live URL.

## 5. Hand-off
Give per-demo demo scripts (what to click, one sentence to say) in the meeting notes file, the GitKraken commit text, and the Pages steps.
