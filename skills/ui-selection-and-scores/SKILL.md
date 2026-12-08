---
name: ui-selection-and-scores
description: "Use when building pickers, filters or score panels."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UI, Form, Selection, DataDisplay, Gauge, GSAP]
    related_skills: [ui-visual-design, ui-motion-craft, cinematic-scroll-motion]
---

# Choosing 1 of N, and showing a score

Patterns for the two things most dashboards get wrong: a chooser with more
options than fit in a dropdown, and a metric that has to be readable without
being decorative. Numbers below were measured in a browser at 1280px
(2026-12-08), not estimated.

## When to Use

- Building a picker: category, mood, plan, difficulty, mode.
- Building a filter bar or a "choose up to 3" control.
- Showing a score/quality/progress value as a ring, bar or 3-metric panel.
- Reviewing code that hides 10+ options inside a `<Select>`.
- Skip for plain text inputs and for tables of many rows.

## 1. Pick the control by option count

| Options | Control | Why |
|---|---|---|
| 2–5 | chips / segmented control | one row, no vertical cost |
| **6–12 with icon or description** | **card grid (radio)** | everything visible, descriptions readable |
| 13–30 | card grid **+ search input** + live count | search beats scrolling |
| 30+ or no descriptions | combobox (cmdk-style) | grid would be endless |

Measured trade-off, 8 options: a closed `<select>` shows **1/8** options in
44px; a card grid shows **8/8** in 326px. That extra **282px** is only worth it
when choosing correctly requires reading the descriptions. In a secondary
settings form, keep the dropdown.

## 2. Card grid that is accessible without JavaScript

Use real radios. A 1px, `opacity: 0` input inside the label gives you arrow-key
navigation, screen-reader group semantics and form submission for free. Never
`display: none` the input (removes it from the a11y tree) and never build a
div-only chooser.

```html
<fieldset>
  <legend>Giọng điệu</legend>
  <label class="opt">
    <input type="radio" name="mood" value="calm" checked>
    <span class="opt__box">
      <svg class="opt__icon" aria-hidden="true">…</svg>
      <span><span class="opt__title">Điểm tĩnh</span>
            <span class="opt__desc">Giọng đều, không phán xét</span></span>
    </span>
  </label>
</fieldset>
```

Rules that keep it from looking broken:

- **`display: block` on title and description.** Inline spans run the title and
  the description into one line — the most common bug when porting a heading
  into a card.
- **Selected state = 3 signals**: 2px border, tinted background, and a tick.
  Colour alone fails for colour-blind users.
- **Compensate the border**: `border-width: 2px` + `padding: 11px` so the card
  keeps its exact height when selected (12px padding + 1px border → 11px + 2px).
- **Reserve room for the tick**: `padding-right: 26px` when checked, or the tick
  sits on the text.
- Hover changes **border colour only**; growing on hover in a grid causes
  jitter as rows reflow.
- Disabled: `opacity: .5; cursor: not-allowed` on the box, `disabled` on the input.

## 3. Never hide descriptions inside a dropdown

Radix/shadcn `SelectItem` does not wrap long content: the description gets
ellipsised or forces an uneven row. If the description is what helps someone
choose, it has to be visible before the choice — that means a grid or a list,
not a select. Grouping inside `SelectContent` with plain `<div>` headers also
loses keyboard semantics; prefer a search field + flat list.

## 4. Filter + count + empty state

For 13+ options add a search box directly above the grid:

- `<label class="sr-only">` for the input (placeholder is not a label).
- Live count in `role="status"`: `3/20 danh mục khớp "nấu"` — announces to
  screen readers without stealing focus.
- Empty state names the term and suggests a shorter query; never leave a blank
  area.
- Keep the chosen value when the filter changes (store it outside the filtered
  list), otherwise re-render silently clears the selection.

## 5. Score ring: geometry and honest contrast

A donut gauge is a *graphical object* → it needs **≥ 3:1** against the
background, not the 4.5:1 text rule (and definitely not "the accent looks nice").

```js
const STROKE = 8, R = 50 - STROKE / 2;      // viewBox 100 → r = 46
const CIRC = 2 * Math.PI * R;               // 289.0265
bar.style.strokeDasharray = CIRC;
bar.style.strokeDashoffset = -CIRC * (1 - p);  // âm + rotate(-90deg) = 12h, clockwise
```

- `rotate(-90deg)` on the `<svg>` moves the start to 12 o'clock. With a
  **positive** offset the ring draws counter-clockwise, so the gap lands
  somewhere nobody expects — use a negative offset.
- Verify the numbers: 9/10 → `−28.903`, 6/10 → `−115.611`, 3/10 → `−202.319`.
  If your offset for 9/10 isn't ~29px, the formula is wrong.
- Lime `#30D848` on white is **1.90:1** → invisible as a gauge stroke. Use a
  measured status palette instead (e.g. `#1A7A2A` 5.44, `#A8560B` 5.25,
  `#B3261E` 6.54). Check with `tools/contrast.py`.
- Put `role="img"` + `aria-label="Clarity: 9 trên 10"` on the **wrapper** and
  `aria-hidden="true"` on the SVG and the numeric overlay, or the value is read
  twice.
- Loading: `aria-busy="true"` + `role="status"` text. Empty: dashed ring + em
  dash, never a 0-value ring (0 reads as a real score).

## 6. Three-metric panel with progressive disclosure

Scores work best as one overall number + 3 sub-scores + a tip that appears
**only below the threshold** (`value < 0.7`). Showing every tip at all times
turns a score panel into a wall of advice nobody reads.

Thresholds that read naturally: ≥ 80% good · 50–79% attention · < 50% bad.
Always print the number next to the ring; the arc alone is not readable.

## 7. Irregular grid as a data matrix

For a layout with holes (periodic table, seat map, calendar heatmap), encode the
layout as an array of rows with `0` as empty and render it; do not hand-place 118
elements.

```js
const rows = [[1,0,0,…,2],[3,4,0,…,10]];   // 0 = ô trống
```

Two fixes over the common implementation: use CSS Grid with
`repeat(18, minmax(0,1fr))` + `aspect-ratio: 1` instead of fixed `w-14` +
`min-w-[1000px]` + `overflow-x: auto` (that version forces horizontal scrolling
on every phone), and avoid `whileHover={{scale: 1.1}}` inside a dense grid — the
scaled card overlaps neighbours unless the grid has its own stacking context.

## 8. One object travelling across sections (GSAP)

A product visual that moves through 5 sections is 5 chained ScrollTriggers on
the same element, each with `scrub: true` and `immediateRender: false`:

```js
const mm = gsap.matchMedia();
mm.add('(min-width: 991px)', () => {
  gsap.to(el, { scrollTrigger: { trigger: '#s2', start: 'top bottom', end: 'center center', scrub: true },
                y: '85vh', x: '18vw', rotate: 90, ease: 'power1.inOut', immediateRender: false });
});
return () => mm.revert();
```

Pitfalls seen in real code: hard-coded `y: '344vh'` values break the moment a
section's height changes — derive the travel from the trigger element's own
`getBoundingClientRect()` or use `yPercent` with pinned sections. `gsap.matchMedia`
is right (desktop-only motion) but the callback **must** be paired with
`mm.revert()` and a `prefers-reduced-motion` branch, which the original lacked.
`SplitText` is a paid Club plugin — check the license before shipping it.

## Review checklist

- [ ] Option count → control matches the table above.
- [ ] Descriptions visible before the choice, never ellipsised in a select.
- [ ] Radios are real inputs; arrows work; focus ring visible.
- [ ] Selected state has 3 signals and does not change card size.
- [ ] Filter has a label, a live count and a real empty state.
- [ ] Gauge stroke ≥ 3:1 against its background (checked, not assumed).
- [ ] Score read once by screen readers; number always visible.
- [ ] Tips only appear below the threshold.
- [ ] Dense grid is CSS Grid + aspect-ratio, no fixed px + horizontal scroll.

## Sources

- `Kedhareswer/platform-prompt-alchemy-lab` (MIT, commit `c97e771`): donut
  `Gauge`, `PromptQualityIndicator`, `DomainSelector` (24 options in a select),
  `EmotionalToneSelector` (8 options in a select).
- `Kedhareswer/interactive-periodic-table` (MIT, commit `03cfad3`): data-matrix
  grid, filter chips, empty state, framer-motion hover.
- `Kedhareswer/Audrio_GSAP` (no license — read only, not copied): chained
  ScrollTrigger object travel.
- Numbers measured in `components/corporate-b2b-navy/{indicator/score-gauge,
  form/option-grid}/demo.html` and recorded in their READMEs.
