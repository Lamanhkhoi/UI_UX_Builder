# Palette variant from a client design (Canva, Figma, PDF)

Used for `index-canva.html` (PHTSO name card). Layout, fonts and motion untouched; only colour.

## 1. Get exact colours, do not eyeball
- Canva `/edit` links open read-only as `/view` in browser_exec without login (title shows the design name).
- Screenshot, then sample pixels with PIL `Counter(im.crop(box).get_flattened_data())` on flat areas
  (background, logo, body text). Scroll with `Input.dispatchMouseEvent` mouseWheel to reach page 2.
- PHTSO card result: navy `#092337`, logo green `#2FD848`, white, slate text `#647481`.

## 2. Assign roles by contrast, before writing CSS
Compute WCAG ratios in Python first (`execute_code`). Typical outcome for a bright brand accent:
| use | colour | ratio |
|---|---|---|
| bright accent on navy, or as full-bleed bg with navy text | #2FD848 | 8.4:1 vs navy |
| white text on bright accent | fails | 1.9:1 |
| accent for text/lines on white/cool cream | same hue darkened #137A33 | 5.4 / 5.0 |
| muted text on cool cream | slate darkened #56667A | 5.4 |
Keep a separate functional `--danger` for form errors (green errors read as success).

## 3. Contextual accent token instead of many tokens
`--accent: var(--accent-ink)` at :root, then surface rules switch it:
`.on-dark, .hero, .page-hero, .site-footer, .preloader, .site-header:not(.is-solid){ --accent: var(--accent-bright) }`,
`html.menu-open .site-header{ --accent: var(--accent-ink) }`, accent section `{ --accent: var(--night); background: var(--accent-bright) }`.
Pitfall: on the element that overrides `--accent`, a `background: var(--accent)` resolves to the NEW value; set the section background explicitly.
Buttons need per-surface recipes (solid bright with navy text; light outline turns navy inside the bright section).

## 4. Script the variant
Write `_qa/make_<variant>.py` that reads the original and applies asserted replacements (count must be >= 1),
renames semantic classes (`tone-red` -> `tone-accent`, rename `--on-red` vars BEFORE the `on-red` class),
and greps for leftovers. Re-running it after the original changes regenerates the variant.

## 5. Show the risky choice
A full-bleed bright accent is loud. Preview the alternative by injecting a `<style>` in the page and
screenshot A/B with `qa_sheet`, then let the user pick instead of guessing.
