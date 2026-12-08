---
name: cinematic-scroll-motion
description: "Use for scroll-scrubbed, drag and fly-open motion work."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UI, Motion, Scroll, Spring, Video, Drag, SharedElement]
    related_skills: [ui-motion-craft, motionsites-web-builder, gsap-lenis-single-file-site]
---

# Cinematic scroll motion: scrub, spring, drag walls, fly-open

Engineering values for the heavy end of web motion — the parts that break when
improvised. Numbers below are the shipped values from MotionSites' **Street
Drop** spec (MIT, see Sources), cross-checked against the `craft.md` reference
inside the `motionsites-web-builder` skill. Use `ui-motion-craft` for
ordinary UI transitions; use this when scroll *is* the timeline or an element
must move between two layout positions.

## When to Use

- A hero where **scroll drives a video frame by frame** (product turn, fashion film).
- An **infinitely wrapping draggable grid/wall** with inertia.
- A **shared-element transition** (grid item flies into a detail view).
- Any layout that must scale like an artboard instead of using breakpoints.
- Skip it for hover states, dropdowns, toasts — that's `ui-motion-craft`.

## 1. Artboard unit instead of breakpoints

One CSS variable replaces a dozen media queries: `u = viewport width / 1440`.
Every desktop dimension is written in `u` and the whole layout scales like an
artboard. Pixel minimums keep it usable: sizes are `max(<min-px>, n·u)`.

```css
:root { --u: calc(100vw / 1440); }
.hero-nav { font-size: max(12px, calc(17 * var(--u))); }
.grid-col { width: calc(174.7 * var(--u)); }
```

Type sizes from the spec: hero nav `max(12px,17u)`, micro labels
`max(10px,14u)`, hover tag `max(9px,8.6u)`, body/manifesto `max(10px,13u)`.
Below 768 px the `u` system is replaced by fixed px values — do not drag the
artboard unit into phone layouts, it produces 9 px text.

## 2. Spring integrator (the only honest way to smooth scroll)

A lerp is frame-rate dependent and feels different on 60 vs 144 Hz. Integrate
the spring at a **fixed timestep** and clamp the lag so a fast flick cannot
desync the visual from the scroll position.

```js
// stiffness 26, damping 10 — story position for a 3.85-screen pinned hero
const STEP = 1/240, REST = 0.0005;
function stepSpring(s, v, target, dt, k = 26, c = 10) {
  let acc = 0;
  for (let t = 0; t < Math.min(dt, 0.25); t += STEP) {
    acc += (k * (target - s) - c * v) * STEP;
    v += acc * STEP;
    s += v * STEP;
  }
  return [s, Math.abs(v) < REST ? 0 : v];
}
const story = Math.max(target - 0.55, Math.min(target + 0.55, s)); // anti-lag clamp
```

Values that shipped: story spring `k=26, c=10`; drag follow (stiff, follows
the finger) `k=300, c=34.6`; release settle (soft) `k=90, c=18`; cursor
spotlight lerp `.1`; pointer parallax and scroll-scrub `.12`; pinned stages `.14`.
Cap `dt` at 0.25 s so a background tab returning to focus does not explode.

## 3. Frame-accurate video scrubbing

Two failure modes: white flash from network seeks, and jitter from overlapping
seeks. Fix both.

```js
// 1. Download once, play from memory so every seek is instant
const buf = await (await fetch(src)).blob();
video.src = URL.createObjectURL(buf);

// 2. One seek at a time, never while seeking
let pending = null, seeking = false, shownFrame = 0;
function seekTo(frame) {
  if (seeking) { pending = frame; return; }
  if (shownFrame === frame) return;
  seeking = true; pending = null;
  video.currentTime = (frame + 0.5) / 24;          // 24 fps source
}
video.addEventListener('seeked', () => {
  seeking = false;
  if (pending !== null) seekTo(pending);
});
// 3. Trust the decoder, not your variable
video.requestVideoFrameCallback(() => { shownFrame = Math.round(video.currentTime * 24 - 0.5); });
```

Map scroll → frame with a **monotone cubic Hermite** so speed varies but never
reverses. Shipped control points (story `s` → frame):

| s | 0 | 0.75 | 1.10 | 1.75 | 2.25 |
|---|---|---|---|---|---|
| frame | 0 | 29 | 36 | 78 | 120 |

Tangents = harmonic means of neighbouring slopes, zero at the ends; past 2.25
hold on the last frame. The pinned track is `(3.85 + 1) × heroHeight`, with a
CSS fallback of `485svh` before script runs and **2 screens with no scrubbing**
under `prefers-reduced-motion`.

If the video fails, keep the poster (preloaded, 1920×1080). Video fade: none on
load (start at opacity 1 when ready), so no flash through black.

## 4. Wrap-around drag wall

An infinite 2D wall is a grid plus clones, not a library.

- Pitch = one column/row step (`174.7u` / `308.5u` here). Offset is measured in
  **pitches**, never px, so resize does not break it.
- Give each figure a hidden clone exactly **one line-length away**; show it when
  the original is within one pitch of the leading edge. Nothing is ever
  re-created, so scroll position and focus survive.
- Direction lock: a press that moves > **6 px** picks the axis by dominant
  delta — horizontal drags the row, vertical drags the column.
- Release inertia: velocity from the **last 100 ms**, capped at **14 pitches/s**,
  projected by `v × 0.22 s`, rounded to a whole pitch, then settled by the soft
  spring (`k=90, c=18`) and committed as the new order.
- Motion blur while a line moves: directional Gaussian via an SVG filter,
  `radius = speed_px_per_s / 230`, capped at **8**, disabled below **0.6**.
  Horizontal blur on rows, vertical on columns — a 2D blur reads as lag.
- While moving, suppress hover swaps and labels; restore on settle for the
  figure under the pointer.
- Touch: capture **horizontal drags only** (vertical swipes must scroll the page);
  a tap without drag opens the detail view.
- Accessibility: arrow keys on a focused figure shift its row/column by one; the
  figure is a real `<button>` with `aria-label="Name, price USD"`.

## 5. Shared-element fly-open

Do not animate two elements. Move one, hide the source.

1. Record the source rect, hide the source figure.
2. Render the detail element at its **final** box, then apply the inverse
   transform (translate + scale) that maps it back onto the source rect.
3. Animate to identity over **0.85 s** with `cubic-bezier(0.76,0,0.24,1)`.
4. If the source was partly clipped by the nav or footer, clip the same portion
   at the start and open the clip during the flight.
5. Close reverses at **0.7 s**, then the source reappears — only after the
   return lands.
6. Push a history entry on open so browser Back closes it; set the page behind
   `inert`, lock scroll, and restore focus to the source on close.

Swap the placeholder image for the large one after `decode()` so the upgrade is
invisible.

## 6. CRT / texture overlay stack (reference)

Three fixed, `pointer-events: none` layers above everything, hidden in print:

| Layer | Recipe |
|---|---|
| Glass (z 48) | 6×6 px dot-mask tile repeated at 3.04 px, rotated 0.15°, `mix-blend-mode: multiply`, opacity .58 |
| Lens (z 49) | elliptical glare 46%×30% at 28% 14% (white 7.5% → transparent) + vignette 120%×95% at 50% 46% (transparent → `rgb(0 0 18/.34)` at 58→100%) + 118° linear sheen (white 3% → transparent by 34%) |
| Grain (z 50) | inline SVG `feTurbulence` fractalNoise `baseFrequency .9`, 3 octaves, `mix-blend-mode: overlay`, opacity .5 |

Grain at .04–.15 opacity is the general-purpose value (`craft.md`); .5 only
works with `overlay` blending. Keep the mask at 3 px so it survives DPR 2
without moiré.

## Failure modes to design against

| Symptom | Guard |
|---|---|
| Scrubbed video jitter | Seek only when `!seeking`; single pending frame; lerp the target |
| Competing animations | Cancel the previous rAF; `isAnimating` lock 650–1000 ms |
| Blank page if JS fails | Rest state visible; script forces the final state after 2 frames |
| Horizontal scroll from oversized type | `overflow-x: clip` on root; vw type with `nowrap` + clipping |
| Desktop-only interaction on touch | Disable hover/scrub under 1024 px or `(hover: none)` |
| White flash on dark hero | `html,body{background:…}` as the **first** CSS rule |
| 100vh clipping on mobile | `height:100vh; height:100dvh`; safe-area insets |
| Layout shift on rotating/typed text | Fixed-height line box; reserved media aspect ratio |

## Sources

- Street Drop spec (`Motionsites-AI/street-drop`, MIT):
  `https://github.com/Motionsites-AI/street-drop/blob/main/PROMPT.md` — all
  spring/drag/scrub numbers above are from it.
- MotionSites Web Builder skill (MIT except `examples/` + `media/`): taste rules
  with numbers live in the `craft.md` file of that skill; 58 technique recipes
  sit in its `techniques/` folder. Load that skill as a **library**, not a workflow.
