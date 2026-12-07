# Cursor-following creature (canvas), e.g. an Eastern dragon

Verified in a standalone mockup (no JS errors under synthetic mouse moves).

## Structure
- Full-area `<canvas>` overlay with `pointer-events:none` so clicks pass through; size with devicePixelRatio (cap 2) and re-size on `resize`.
- Body = N points (64) at fixed spacing (7px), follow-the-leader: head eases toward a target (`h += (t-h)*0.12`), each next point is placed at distance GAP along the angle to its predecessor. Add a small `sin(now/260 - i*0.35)*0.045` to the angle for a swimming ripple.
- Idle: track time since last `pointermove`; blend the target into an orbit around the cursor (`cos(now/620)*70`, `sin(now/410)*38`) so the creature never freezes.
- Radius profile tapers head -> tail (`15*(1-t)^0.9 + 1.2`).

## Drawing (order matters)
1. Legs first (under the body) at two segment pairs, bent quadratic strokes with small gold claws.
2. Dorsal fin: a wavy offset of the spine on the back side, filled gold, closed against the opposite outline.
3. Body as ONE ribbon: left/right outlines from per-point normals, smoothed with midpoint `quadraticCurveTo`, filled with a red gradient and `shadowBlur` glow. Drawing separate circles per segment looks like a bead chain/centipede.
4. Belly stripe (lighter band between 0.35r and 0.95r), scale arcs every 2 segments, flame-shaped tail tip.
5. Head last: translate/rotate to the first segment's angle, scale ~1.45; horns, gradient skull, glowing eyes, animated whiskers.

## React port (page-wide)
- Separate component (`dragon-cursor.tsx`) rendered after the template: `position:fixed; inset:0; pointer-events:none; z-index` above the sticky nav, listen on `window` `pointermove`.
- Gate with `matchMedia('(hover: hover) and (pointer: fine)')` plus reduced motion; when gated, hide the canvas and skip the loop.
- Start at `opacity:0` and fade in on the first pointer move (otherwise it sits mid-page on load); stop the rAF while `document.hidden`, resume on `visibilitychange`.
- Remove listeners and `cancelAnimationFrame` in the effect cleanup (StrictMode mounts twice in dev).
- A red creature over red hero/CTA sections loses contrast: offer a dark outline or a gold variant there.

## Product rules
- `prefers-reduced-motion: reduce` -> draw once, no rAF loop.
- Hide on touch / coarse pointers (`matchMedia('(pointer: coarse)')`), there is no cursor to follow.
- Colours from the page palette (crimson template: `#d11f26` body, gold accents, red glow).
- Mockup copy in Vietnamese needs a font with VI diacritics (Georgia stacks them badly; `'Times New Roman'` or Be Vietnam Pro render fine).
