---
name: ui-motion-craft
description: "Use when adding motion or transitions to a UI."
version: 1.0.0
author: Hermes Agent (uiuxbuilder)
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UI, Motion, Animation, CSS, React, Tailwind]
    related_skills: [design-taste-frontend, ui-ux-pro-max, frontend-design]
---

# UI Motion Craft — 10 rules with numbers

Motion is the difference between an interface that works and one that feels
alive. Source: reel `facebook.com/reel/1708832020627603` (@getlayersai),
43.9 s, before/after demo for each rule. Captions below are the exact
on-screen values, verified frame-by-frame.

Use this when a UI is functionally done but feels "dead", when adding a
dropdown/drawer/toast/like button, or when reviewing a diff that touches
`transition`, `transform`, or animation.

## When to Use

Load this when: adding a dropdown/drawer/modal/toast, wiring a like/save/follow
button, building a loading state, or reviewing any diff that touches
`transition`, `transform`, `animation`, or `ease-`. Skip it for pure
colour/typography work.

## The rules

| # | Rule | Exact value from the video |
|---|------|---------------------------|
| 1 | Press shrink | `scale(0.95) while pressed` |
| 2 | Never pop from zero | `from scale(0.95) + opacity 0` |
| 3 | Trigger origin | `transform-origin: the trigger` |
| 4 | Stagger lists | `+60 ms per item` |
| 5 | Skeletons over spinners | `skeleton, then fade the content in` |
| 6 | Roll the numbers | `roll changed digits` |
| 7 | Shake on error | `shake once, then show the error` |
| 8 | Draw the check | `stroke-dashoffset → 0` |
| 9 | Exit faster | `enter 250 ms · exit 150 ms` |
| 10 | Be optimistic | `update first, sync after` |

## 1. Press shrink

A button that dips when tapped feels physical. Never go below ~0.96 — 0.85
reads as "broken", and animating `width`/`height` instead of `transform`
forces layout on every frame.

```css
.btn { transition: transform 120ms ease-out; }
.btn:active { transform: scale(0.95); }
```

Tailwind: `transition-transform duration-150 active:scale-95`.
Apply to every clickable surface (icon buttons, cards that open a detail,
segmented controls) — inconsistency here is what makes one part of the app
feel cheaper than another.

## 2. Never pop from zero

`scale(0)` + `opacity: 0` looks like an element materialising out of nothing.
Start at 0.95 so it reads as "already there, just hidden".

```css
.pop { opacity: 0; transform: scale(0.95); }
.pop[data-open] { opacity: 1; transform: scale(1);
  transition: opacity 160ms ease-out, transform 160ms cubic-bezier(.16,1,.3,1); }
```

## 3. Transform origin = the trigger

A menu must grow out of the button that opened it, not out of its own centre.
Set the origin from the trigger's position so the animation tells the user
where the panel came from.

```js
// anchor right-aligned dropdown near the right edge
const r = trigger.getBoundingClientRect();
panel.style.transformOrigin = `${r.right - panelRect.left}px ${r.bottom - panelRect.top}px`;
```

Simpler default: `transform-origin: top right` for dropdowns off a top-right
avatar, `bottom left` for a bottom-left FAB. Wrong origin is the single
most-noticed "cheap" tell in menus.

## 4. Stagger lists

Items arriving one after another read as a sequence with a beginning. 60 ms
per item; cap the total: with 20 rows the last one starts at 1.2 s, which
feels broken — cap `i` at ~8 (`Math.min(i, 8)`).

```css
.row { animation: arrive 220ms ease-out both; animation-delay: calc(var(--i) * 60ms); }
@keyframes arrive { from { opacity: 0; transform: translateY(6px); } }
```

Use for list/grid entrance after navigation or filter change — not on every
re-render (that turns into jitter). Trigger it by keying the container on the
filter value.

## 5. Skeletons over spinners

A spinner says "wait". A skeleton says "what you asked for is coming and it
has this shape" — it also reserves layout, so nothing jumps when data lands.

```jsx
{loading ? <CardSkeleton /> : <Card data={data} className="animate-[fadeIn_180ms_ease-out]" />}
```

Skeleton block dimensions must equal the real content's, radius included.
Only use a spinner for actions with unknown duration (submit, upload) where
there is no shape to preview.

## 6. Roll the numbers

Counters (likes, cart total, stats) should roll only the digits that change.
Use `tabular-nums` so width never shifts, and animate `translateY` inside an
`overflow: hidden` column.

```css
.num { font-variant-numeric: tabular-nums; display: inline-block;
  transition: transform 240ms cubic-bezier(.16,1,.3,1); }
```

A jump cut makes a counter feel like a page reload; a roll makes it feel
like a live number.

## 7. Shake on error

A small horizontal shake (~4–6 px, 300–400 ms, once) says "wrong" before the
user finishes reading. Rules:

- Shake **once**, then reveal the error message. Continuous shaking is a bug.
- Shake amplitude stays under ~8 px or it reads as a rendering glitch.
- Never rely on the shake alone: pair it with real text (`Wrong password`)
  and a red border. Colour + motion are enhancements, never the message.
- Wrap in `@media (prefers-reduced-motion: reduce)` and drop to a plain border
  + text change.

## 8. Draw the check

Success lands harder when the tick draws itself than when it appears.
`stroke-dasharray` = path length, animate `stroke-dashoffset → 0` over
~350 ms, then fade in the label.

```css
.tick path { stroke-dasharray: 48; stroke-dashoffset: 48; animation: draw 350ms ease-out forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
```

In React use `pathLength` normalization (`pathLength="1"`, dasharray 1) so you
do not have to measure the path in JS.

## 9. Exit faster than enter

Closing should be quicker than opening: `enter 250 ms · exit 150 ms`. The
asymmetry makes the interface feel responsive — the user already knows what
they dismissed and wants it gone. Same rule for toasts, modals, drawers,
page transitions.

Implementation gotcha: with conditional rendering the exit never plays.
Either keep the node mounted and toggle a class, or use a library
(Framer Motion `AnimatePresence`, Vue `<Transition>`) that defers unmount.

```jsx
{open && <Panel className="data-[state=open]:animate-in" />}  // exit lost
<AnimatePresence>{open && <Panel motion={exitFast} />}</AnimatePresence>  // exit kept
```

## 10. Be optimistic

For 99%-success actions (like, follow, save, star), update the UI instantly
and sync in the background: `update first, sync after`. If the request fails,
roll back and show a discreet error — do not block the interaction on a network
round trip.

```js
setLiked(true); setCount(c => c + 1);
api.like(id).catch(() => { setLiked(false); setCount(c => c - 1); toast.error('Chưa lưu được'); });
```

Only skip this for irreversible or money-related actions (payment, delete
account) where the user must see confirmation from the server first.

## Patterns learned from component code (21stdev batch 1, measured)

Runnable versions: `C:\UI_UX_Builder\UI_UX_Builder\components\neutral\` (pill-navbar, glass-menu, feature-accordion, stepper-form).

- **Two-layer clip reveal.** Put an inverted copy of a row on top and clip it with `clip-path: inset(0 Rpx 0 Lpx round 999px)`; text flips colour exactly at the pill edge. Animate the two edges separately: leading edge 0.36s `easeOutCubic`, trailing edge 0.72s `easeInOutBack(1.3)` → the pill stretches and settles (measured overshoot 12.8-15.5px). Cache link boxes with `ResizeObserver` + `document.fonts.ready`; per frame only write the clip string.
- **Follow a moving target with an exponential, not a transition.** `pos += (target - pos) * (1 - Math.exp(-dt / tau))`, tau = 70ms, re-read the target every frame, stop the rAF when settled. Measured: 120px gap -> 34px at 127ms -> 6.3px at 214ms -> 0 at 555ms while the target row itself was resizing.
- **Out, then in.** When swapping content in one slot: fade old out 140ms, swap DOM, fade new in 240ms. Never two layers at once (no double exposure).
- **Height to auto without JS:** `display:grid; grid-template-rows: 0fr -> 1fr` on a wrapper whose child has `min-height:0; overflow:hidden`. Delay `visibility:hidden` by the close duration so content stays visible while collapsing.
- **Restart a CSS animation without remounting** (shake on every submit): alternate two identically defined keyframes (`is-shake` / `is-shake-b`). Changing React `key` to restart it remounts the input and kills focus mid-typing.
- **Rolling text (two stacked copies, translateY -100%):** the clip box height must be >= font ascent + descent. At 15px system font that is 16 + 4 = 20px = 1.33em; 1.2em leaks the neighbour copy's descender. Use 1.5em. Disable the roll when the label may wrap (narrow screens), otherwise line 2 is clipped.
- **One rAF loop writes the DOM directly** for timers/progress bars (no React re-render per frame); pause on hover, keyboard focus, `IntersectionObserver` off-screen, `document.hidden`.
- **Auto-advancing content needs a visible Pause button** (WCAG 2.2.2) and a dwell long enough to read: ~18 words at 200-250 wpm = 4.3-5.4s -> 6000ms, not the 1850ms of showreel-style demos. Under reduced motion start paused.
- Large panels may exceed the 250ms rule: a menu travelling ~330px used 0.36s open / 0.24s close (exit still faster).

## Speed & easing reference

| Interaction | Duration | Easing |
|---|---|---|
| Press feedback (`:active`) | 100–150 ms | `ease-out` |
| Hover / focus colour | 120–180 ms | `ease-out` |
| Popover / dropdown in | 160–200 ms | `cubic-bezier(.16,1,.3,1)` |
| Popover / dropdown out | 150 ms | `ease-in` |
| List item stagger | 200–250 ms each, +60 ms delay | `ease-out` |
| Modal / drawer in | 250 ms | `cubic-bezier(.16,1,.3,1)` |
| Modal / drawer out | 150 ms | `ease-in` |
| Success tick draw | 300–400 ms | `ease-out` |
| Counter roll | 200–260 ms | `cubic-bezier(.16,1,.3,1)` |

Anything over 400 ms on a control the user directly triggered feels sluggish.
`linear` is for progress bars and spinners only.

## Non-negotiables

1. **`prefers-reduced-motion`** — wrap every non-essential animation; keep
   opacity fades, drop the movement. A shake or scale loop can trigger nausea.
2. **Animate `transform` and `opacity` only.** `width`, `height`, `top`,
   `left`, `box-shadow` cause layout/paint on every frame.
3. **Never animate without a state change.** Motion that fires on mount for
   the whole page feels like a template.
4. **Every dismissed element still unmounts.** Exit animations must not leak
   focusable nodes or keep `aria-hidden` panels in the tab order.

## Review checklist (run before calling motion "done")

- [ ] Every clickable surface has press feedback (~0.95).
- [ ] Open animation starts at 0.95 + opacity 0, origin anchored to trigger.
- [ ] Dropdown/modal exit is shorter than enter and actually plays.
- [ ] Loading states use skeletons that match real content size.
- [ ] Error states shake once **and** show text; reduced-motion path checked.
- [ ] Optimistic actions have a rollback path.
- [ ] Re-tested at 375 / 768 / 1280 px and with reduced motion on.

## Sources

- Reel `facebook.com/reel/1708832020627603` (10 rules above).
- `Kedhareswer/21stdev-my-components` (no licence: ideas only, code rewritten): `ink-pill-navbar`, `frosted-glass-menu`, `dot-matrix-feature-accordion`, `cascade-signup-form`. Note: `learn/notes/2026-12-09-21stdev-batch-1/` in the UI_UX_Builder repo.
