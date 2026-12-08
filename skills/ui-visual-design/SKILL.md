---
name: ui-visual-design
description: "Use when laying out or styling any interface."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UI, Visual, Typography, Spacing, Colour, Contrast, Layout]
    related_skills: [ui-motion-craft, cinematic-scroll-motion, design-taste-frontend, ui-design-review]
---

# UI visual design: the safe rules, with numbers

28 rules from Anthony Hobday's "Visual design rules you can safely follow
every time" plus three guidelines from Adham Dannaway's *Practical UI*, merged
because they overlap: grouping, spacing scale, contrast, depth, type. They are
**defaults, not laws** — break one only on purpose and be able to say why.

## When to Use

- Building or restyling any screen: choosing spacing, borders, shadows, radii,
type sizes, palette.
- Reviewing a UI that "looks off" but you can't name why.
- Deciding whether to add a container/card or just use spacing.
- Skip for motion (use `ui-motion-craft`) and scroll choreography
(`cinematic-scroll-motion`).

## Colour and contrast

1. **Near-black and near-white, never pure.** Pure `#000` against colour is
   uncomfortably harsh; pure `#fff` glares. Use `#0B0D10`, `#141515`,
   `#f7f3e6`, `#fcfcfc`. Every "black" / "white" below means the near version.
2. **Saturate your neutrals.** Add a trace of the brand hue to greys so the
   palette reads as one family — **under 5% HSB saturation** is enough.
   *Verified exception:* Street Drop's `#0B0D10` measures **S 31%** (hue 216)
   and still reads as black aquarelle, because at B 6% the chroma is almost
   invisible. The 5% figure is guidance for mid-tone neutrals, not for
   near-blacks.
3. **High contrast on what must be noticed** (primary button, key content),
   **low contrast on structure** (divider lines, shadows). Contrast is a
   budget: spend it where the eye should land.
4. **Palette colours must differ in brightness, not only hue.** Two mid blues
   that differ only in hue compete; differing brightness gives hierarchy.
5. **Warm or cool, not both.** If neutrals are warmed, the accents must be
   warm too (or all cool). Mixing makes the palette feel accidental.
6. **Container vs background brightness:** within **12%** HSB brightness for
   dark UIs, **7%** for light UIs. Measured on ~100 well-designed sites.
   Check with `python tools/palette-check.py --pair "#141515" "#0B0D10"`.
   Verified on our own palettes: `vhs-cream-ink` card/bg = **1.9%** (limit 12),
   `navy-lime-white` card/bg = **3.1%** (limit 7) → both pass.
7. **Container borders must contrast with BOTH the container and the page.**
   A border set to a value *between* them disappears. On dark: the 1px line
   is lighter than both; on light: darker than both.

## Layout, spacing, alignment

8. **Measurements come from one scale.** Multiples of 8 (or a 4px base) for
   spacing, sizes and column widths. Arbitrary values are the fastest way to
   make a layout feel unowned.
9. **Everything aligns with something else.** An element aligned with nothing
   reads as an accident. Horizontal edges, baselines, a shared left rail.
10. **Optical beats mathematical.** Optical centres of odd shapes (play icons,
    triangles, text inside circles) differ from the geometric centre. Nudge by
    eye; do not trust the align-distribute button.
11. **12-column grid if you grid at all.** It divides into 1, 2, 3, 4 and 6 —
    enough flexibility that you stop inventing ad-hoc widths.
12. **Outer padding >= inner padding** in any container. Elements inside are
    more related to each other than to the container itself.
13. **Space between points of high contrast.** Measure gaps edge-of-contrast to
    edge-of-contrast (end of text → start of next block), not from invisible
    boxes.
14. **Order elements by visual weight.** Heaviest first (or against the outer
    edge), lightest last — a diagonal of decreasing weight. Two buttons and
    three links read as a tidy triangle instead of a shrug.
15. **Group with the four methods** (Practical UI), strongest to subtlest:
    1. **Container** (common region: border, shadow, fill) — strongest, most
       clutter;
    2. **Proximity** (space);
    3. **Similarity** (size, shape, colour);
    4. **Continuity** (one aligned line).
    Prefer proximity/similarity first; add a container only when the grouping
    is still ambiguous. Groups usually need 2+ methods, then the container can
    be removed (the music-table example).
16. **Similar-looking elements must function similarly.** Icons styled like
    a secondary button will be clicked. Non-interactive badges must lose the
    action colour, get a rounder shape and a lighter fill.

## Depth

17. **Shadow blur = 2× its Y distance** (4px offset → 8px blur). Closer
    elements cast blurrier, and slightly lighter, shadows.
18. **Closer elements are lighter.** Both light and dark mode: raised surfaces
    gain brightness, matching how light falls in the real world.
19. **Never shadows in a dark interface.** Either the surface is light enough
    to show a shadow (defeating the point) or the shadow is hard enough to
    shout. Use brightness steps and borders instead.
20. **One depth technique per interface.** All soft shadows, or all borders,
    or all brightness steps. Mixing them reads as unprofessional.
21. **Nested corners: inner radius = outer radius − gap.** 30px outside with a
    20px gap → 10px inside. Straight subtraction, no judgement needed.
22. **No two hard divides side by side.** Background change + container edge +
divider line adjacent = clutter. Keep one hard edge and let it do the work.
23. **Simple on complex, or complex on simple.** Text over a photo/pattern
    stays quiet; a bold graphic sits on a calm fill. Complex on complex is
    mush; simple on simple is flat.

## Typography

24. **Body text >= 16px.** Below 16px reading effort rises fast; 16px is the
    browser default for a reason.
25. **Line length 40–80 characters, aim ~70.** `max-width: 65–75ch`. Long lines
    lose the return sweep; short lines stress the eye. Never fill the page
    width with body copy.
26. **Tracking and leading follow size.** Bigger text: tighter tracking and
    leading (H1 `-0.02…-0.05em`, leading 0.9–1.05). Smaller text: looser
    (12px labels `+0.02…0.05em`, leading 1.4–1.6).
27. **At most two typefaces.** The second one is an opportunity to reinforce
    the idea, not to decorate. A mono for labels counts as the second.
28. **Lower the contrast of icons paired with text.** The icon is usually
    visually heavier than its label; drop its opacity/lightness so the label
    stays readable.

## Interaction cost (Practical UI)

- **Interaction cost = physical + mental effort** (look, scroll, search,
  read, click, wait, type, think, remember). It is measurable, so minimise it:
  keep related actions close, cut distractions, cut choices (Hick's law).
- **Targets at least 48×48pt** (Fitts's law). A dropdown asking 1 click +
  1 scroll + 1 click became a stepper: 3 clicks + a scroll → **2 clicks** and a
  short mouse move. Same trick applies to quantity, pagination, filters.
- **Reduce choice, or recommend.** Highlight a small "popular/recommended"
  subset to shorten the decision.

## Two kinds of beauty (Hobday, after Lavie & Tractinsky)

| | Classical | Expressive |
|---|---|---|
| Qualities | order, clarity, symmetry, calm, professional | novelty, energy, high contrast, playfulness, art |
| Methods | structure, proportion, simple shapes, few techniques | variety, complex shapes, many colours, advanced techniques |
| Risk | boring | divides audiences |

Most landing pages should be **classical with one expressive moment** (a
signature animation, one oversized word, one photo). All-classical is safe and
forgettable; all-expressive is noise.

## Review checklist

- [ ] No pure `#000` / `#fff`; neutrals share one temperature.
- [ ] Container/bg brightness delta within 12% (dark) or 7% (light) — measured.
- [ ] Every border visible against **both** sides.
- [ ] Spacing from one scale; every element aligned with something.
- [ ] A group is defined by 2+ methods before a card is added.
- [ ] Shadows: blur = 2× distance, one technique, none in dark mode.
- [ ] Nested radii = outer − gap.
- [ ] Body >= 16px, `max-width` ≈ 65–75ch, tracking tighter as size grows.
- [ ] Max 2 typefaces; icons quieter than their labels.
- [ ] Primary action >= 48×48pt and close to what it acts on.

## Sources

- Anthony Hobday, *Visual design rules you can safely follow every time* —
  https://anthonyhobday.com/sideprojects/saferules/ (28 rules). Same author:
  *Notes on visual design* (classical vs expressive, source of the Lavie &
  Tractinsky reference), `visualtechniques/` (211 techniques) and
  `visualconcepts/` (210 concepts) as browsing libraries.
- Adham Dannaway, *Practical UI* free preview (3 of 100+ guidelines:
  minimise interaction cost, group related elements, ensure ideal line
  length) — https://www.practical-ui.com
- Verified locally with `tools/palette-check.py` (HSB brightness/saturation +
  WCAG contrast) and `tools/contrast.py`. Rules 6 and 2 carry measured numbers;
  aesthetic rules (17, 18, 21) are craft conventions, not measurements.
