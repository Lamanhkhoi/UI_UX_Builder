---
name: ui-anti-slop
description: "Use to strip AI-looking UI down to designed UI."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UI, Audit, Redesign, AntiSlop, Review]
    related_skills: [ui-visual-design, ui-motion-craft, ui-selection-and-scores, design-taste-frontend]
---

# Anti-slop: audit, direction, nine passes

Adapted from **unslop** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)),
[github.com/heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0
(commit `8091f22`). Credit stays with this skill. Rewritten and merged with
our own measured rules; the audit order, the "one bright element" principle and
the direction questions are his.

AI-looking UI fails in predictable ways: everything glows, every label has an
emoji, spacing is arbitrary, the copy shouts. But removing slop is only half
the job — a clean screen that could belong to any product is the next template.
**Every run ends with a screen only this product could have.**

## When to Use

- A screen "looks AI-generated" and you need to name why, then fix it.
- Khoi asks to polish / redesign / “làm cho nó bớt AI”, or hands you a screen
  with purple gradients, glow, gradient text, emoji labels, `New ✨` badges.
- Reviewing a diff before shipping a landing page or dashboard.
- Skip for pure logic work; skip for a screen that is already good (say so).

## 1. Decide how much to change before touching anything

| Verdict | Test | Action |
|---|---|---|
| Heavy slop | signs across colour, type, icons and copy | full process |
| Light slop | mostly designed, a few signs left | **polish mode**: fix only what the audit found; keep palette, type, layout, visual; bigger ideas go in the report as suggestions |
| No slop | audit comes back thin | say so plainly, offer 2–3 refinements with exact values, apply only if asked |

Never redesign a good screen to make it different.

## 2. Direction: five lines, derived from the product

Write these before editing. `clean`, `modern`, `sleek`, `minimal`, `premium`
are banned — they describe every template.

| Line | Question | Beacon example (monitoring tool) |
|---|---|---|
| **Product** | what it does, for whom, one sentence | uptime monitoring for on-call engineers |
| **Character** | 2–3 concrete words | `calm, exact, a little warm` |
| **World** | the place/material it belongs to | instruments, night shifts, control rooms |
| **Moments** | 1–2 places that get rich colour/material | the response-time chart, the status dot |
| **Signature** | one small detail only this product has | live status pulse used **only** on live states |

World sets the neutral tint (paper/wood → warm; night/water/tech → ink;
plain tools → graphite) and the accent family. Land on one accent and use it
on a few percent of the screen.

**Richness goes into one or two moments, the chrome stays quiet.** That is the
whole difference between slop and craft: slop spreads colour and effects over
background, buttons, borders, labels; craft keeps chrome quiet and spends it
on content people remember.

## 3. Audit: name every sign, with where it lives

Go group by group; each line = sign + location + fix. Fastest way to review an
existing screen. (Full list: the `signs.md` file in the unslop source repo.)

**Surfaces/colour** — hue-to-hue gradients on bg/cards/buttons/active nav →
one neutral surface; gradient text in headings/numbers/logo → solid primary;
coloured glows (`shadow-[0_0_20px_rgba(139,92,246,.5)]`) → surface steps +
hairline; radial washes/blobs; neon borders; five near-identical tints stating
five text roles → 3 roles; glass card with white inner highlight + coloured
shadow.

**Type** — headings at 800/900 → 400–500 with size for hierarchy; `NAVIGATION`
uppercase + wide tracking → sentence case; mixed number formats (`$48,210`
next to `$124,860.40`) → one format + `tabular-nums`; negative tracking on
small text → 0; italic for emphasis → colour or weight.

**Icons** — emoji as nav/status/label decoration (`🏠 📈 🚀 ✨ 🔥`) → one line set; emoji inside
pills/counts (`18 👤`) → plain number; many sizes/colours → 16–18px, stroke 1.5,
text-role colour, fixed icon box so labels align.

**Spacing** — `mt-[13px]`, `ml-[7px]`, `h-[31px]` → 4px scale; unequal row heights
in one list; groups closer to neighbours than to their own items; uneven
card padding.

**Copy** — greeting headlines (`Welcome back, Damir 👋`) → name the context
(`October 2026`); exclamation marks; changes without a reference (`+12%!!`)
→ `+12% vs last month`; wordy placeholders (`Search anything...`) → `Search`;
hype words (supercharge, seamless, unlock, magic, AI-powered); trailing
periods on labels; fake data (`$123,456`, `[X]`).

**Components** — glowing pills for counts/plans/shortcuts → quiet mono text
or a keycap; `PRO` / `New ✨` / `Beta 🚀` badges; everything a full pill → radius by
size; rainbow/glowing chart bars, uppercase day labels; sparkline in every stat
card → number + label + change only; equal cards each with the same mini chart
→ one main chart, compact stats, varied widths; logo as gradient tile + sparkle
→ wordmark in the new type, flat glyph.

**Landing/hero** — `✨ Introducing X 2.0` pill → remove; headline that fits any
product; gradient/shimmer headline; floating blobs/orbs/grids behind the hero;
everything stacked and centred; 3+ buttons or chips+avatars under the CTAs;
`Trusted by 10,000+` without a source (ask, then make it specific or remove).

**Visuals** — glossy 3D blobs/orbs/nebula as the hero; stock robots and glowing
brains for “AI”; text or fake UI baked into an image; an image with a hard edge
and a different black than the page; a visual on every section.

**Motion** — `animate-pulse` on things that are not live; `transition-all`;
`hover:scale` on cards; bouncy springs; everything flying in from different
directions; parallax; animating width/height/top/left.

## 4. The nine passes — in this order

Order matters: spacing first because everything reads differently once the
rhythm is right; **copy before type and layout because headline length decides
the size and placement**; visuals and motion last because they must fit a screen
that already works without them.

1. **Spacing.** Everything on a 4px grid (28 and 104 are fine, they are multiples;
   `mt-[13px]` is not). Equal things get equal size. Gaps inside a group <
   between groups. Icons in one column, labels on one line, numbers right-aligned.
   Density: compact panels 16, cards 20–24, page edges 24–32. Nav is the densest
   part — rows 32–36 with 2–4 between, section label 24 above / 8 below.
2. **Colour.** One neutral ramp tinted toward the world. Apps/dashboards stay
   grey (if the background reads orange/blue/green, it went too far — the world
   lives in the accent, charts and moments). Three text roles. One accent, rarely.
   Accent with text on it ≥ 4.5:1; accent as ink on light needs a darker shade.
   On dark, the primary button can be off-white from the ramp with dark text —
   often more deliberate than a coloured button. Borders = primary text at
   6–10% opacity. Dark depth = surface steps + hairline, not shadows. Only
   gradient allowed: a tone shift inside one neutral (`#2b2b2b → #1f1f1f`).
3. **Icons.** Every emoji used as icon → line icon from one set (lucide if the
   project has none). One size, one stroke (16–18 / 1.5). Icon takes its text
   role colour, never its own. Fixed icon box + fixed gap (8–10) so labels align.
   Drop icons that add nothing.
4. **Copy.** Headline says what the product does for whom, using facts already
   on the page. No `!` and no `!!`. No greetings. Short labels. Every change
   says what it compares to. No trailing period on short strings. No hype words.
   Unverifiable claims (`Loved by 10,000+`) → ask, then quiet and specific or
   removed. Mock data plausible. Badges go unless the product needs them.
5. **Type.** One family (plus at most one partner: mono for figures/meta, or a
   display face for the headline only). Few sizes, weights 400/500 (600 rare).
   Hierarchy from size and colour, not weight. Sentence case. No negative
   tracking under 16px. Numbers tabular, one format. No italic.
6. **Layout.** Keep sections and order. Apps keep app proportions (sidebar
   240–280, fluid content capped 1440–1600, real row heights) — never shrink an
   app into a narrow centred column. Landing hero: a scene (one image, subject
   one side, text on the calm side) or an asymmetric split; everything centred is
   the template default. One primary + at most one secondary action. Nav quiet.
   Mobile stacks in reading order; dense previews simplify rather than zoom, no
   text under 11px.
7. **Details.** Nested radius = outer − padding (never < 4); controls 8–10,
   cards 12–16, panels 14–20 — not everything a pill. Counts → quiet muted mono.
   Shortcuts → keycaps. Charts: muted grid, mono labels, **one accent** for the
   thing that matters, others in neutral steps. Stat cards are numbers, no
   sparklines. Vary card widths (equal cards = template). Chart type by data
   (trend = line, comparison = bars, share = one stacked bar, goal = progress).
   Active state = small surface step + hairline, not gradient + glow. Focus ring
   visible.
8. **Visuals.** Decorative filler goes. Dashboards rarely need generated images —
   their moment comes from the product (a careful chart, real content, a live
   status). Landing hero gets one true visual; a preview built in code is better
   than a placeholder box.
9. **Motion.** Remove loops with no meaning, `transition-all`, `hover:scale`,
   bouncy springs. Keep motion that explains: hover = quick colour/surface,
   press = tiny scale down, menu fades and rises a few px, changed number tweens.
   Name the properties. One easing curve, few durations. At most one entrance on
   load with a small stagger.

## 5. Numbers to start from

**Spacing** 4 8 12 16 20 24 32 40 48 64 80 96 128 · inside a control 4–12 ·
related items 2–8 · groups 12–24 · sections 32–64 (landing 80–128) · rows 32/36/44.

**Type** meta 12/16 · captions 13–14/20 · body+nav 14–15/20–22 · logo 16–18 ·
hero sub 18–20/28–30 · card figure 28–32/1 · page title 28–36/1.15 ·
hero headline 56–72 (36–44 mobile)/1.02–1.08. Tracking: 0 under 16px, −0.02em
from 40px, −0.03em from 56px.

**Radius** keycap 4–6 · row/input/button 8–10 · card 12–16 · panel 14–20.

**Neutral ramps (dark):** graphite `#0f0f10 #141415 #19191b #232325`, warm
`#12110f #161513 #1c1a18 #262421`, ink `#07080d #0b0d14 #11141c #1a1e28`.
Text: primary `#ededed/#efe9de/#eef0f5`, secondary `#a1a1a6/#aaa398/#a3a9b8`,
muted `#85858b/#8a847a/#7a8296`. Light ramps mirror this. Muted ≈ 4.5:1 on its
surface — check with `tools/contrast.py`, don't assume.

**Motion** one easing `cubic-bezier(0.22, 1, 0.36, 1)` · hover/press 120–180ms ·
menus 160–220ms · entrances 300–500ms · stagger 40–60ms (max 6 items) ·
rise 6–12px · press scale 0.97–0.98.

## 6. Template check (the last question)

Swap the product name for a competitor's. If the screen still fits, the
direction was not strong enough — push it in the copy, the visual and the
signature detail. This is what separates "clean" from "designed".

## Pitfalls

- **Replacing one decoration with another.** Removing gradients and adding
glass, grain, noise, neon or a bento grid is the same mistake. Remove, don't
swap trends.
- **Changing what the product is.** Features, content and section order stay.
- **Inventing claims or data** to make the screen look better.
- **Rebuilding structure when only values change.** If the goal is *seeing* the
  change (demo, story video), change CSS values only so the browser can tween
  them; keep markup identical.
- **Animating layout in production.** Padding/gap transitions are for
  presentation demos; shipping code animates `transform`/`opacity` only.
- **Empty-valued dataset attributes.** `data-x` with no value reads as `""`, and
  `"" ?? fallback` returns `""` — a real bug that silently emptied three figures
  in our own demo. Read the original value once at init, never from the attribute
  on each toggle.
- **Judging from code.** Screenshot it and look; code review misses overlap,
  contrast and banding.

## Sources

- **unslop** — Damir Sokolovsky (@heydamir), CC BY 4.0,
  https://github.com/heydamir/unslop commit `8091f22`. Inside its
  `skills/unslop/` folder: `SKILL.md` (direction, nine passes, story video),
  `signs.md` (audit groups), `tokens.md` (spacing/type/radius/ramps/motion
  numbers), `visuals.md`, `effects.md`, `rtl.md`, `cjk.md`. We did not adopt
  the story-video pipeline or the RTL/CJK references; open them in that repo
  when a screen needs them.
- Local runnable demo: `learn/notes/2026-12-08-anti-slop/demo.html` (before/after
  on one dashboard, CSS-only morph, contrast measured with `tools/contrast.py`).
