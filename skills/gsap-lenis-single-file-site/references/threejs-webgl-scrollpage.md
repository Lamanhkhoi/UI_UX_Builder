# Single-file three.js / WebGL scroll page

For "one HTML file, pinned 3D object, full-screen scroll sections, shader wipe" briefs. Same skeleton as the GSAP path (marker phases, `node --check`, serve + screenshot gate), different render stack.

## Stack
- three 0.160 via import map (`three` + `three/addons/` from jsdelivr), `RoomEnvironment` through `PMREMGenerator` for glass reflections.
- Lenis UMD with `autoRaf:false`: call `lenis.raf(now)` at the top of your own rAF loop and read `lenis.animatedScroll`. With `prefers-reduced-motion`, skip Lenis entirely and read `window.scrollY` (one `scrollTop()` helper used everywhere).
- Layer split: one fixed full-viewport `<canvas>` (z 0) draws page planes + objects + 3D object; a DOM layer (z 1) holds only what must sit in front of the 3D object or be clickable. `pointer-events:none` on sections, `auto` on links/buttons.
- A static `<link>` to Google Fonts is fine; still `await document.fonts.load(...)` for every family before drawing any canvas text, or headings render in the fallback face.

## Pixel-accurate design frame
- One design frame (e.g. 1440x900 desktop / 390x844 mobile), `S = min(vw/fw, vh/fh)`, `OX/OY` letterbox offsets, `X(x)=OX+x*S`. Every number in the brief maps through this — never hand-place in CSS px.
- Each section = one full-viewport `<canvas>` texture on a plane at `z=-Z0`, scaled by `KZ=(CAMZ+Z0)/CAMZ` so world units stay screen pixels at that depth (CAMZ = (vh/2)/tan(fov/2)). Plane y = `-(i*vh - scrollY)*KZ`.
- An object meant to be pinned at screen px at `z>0` must have its position and scale divided by the perspective magnification `CAMZ/(CAMZ-z)`.
- Canvas textures at `Math.min(devicePixelRatio,2)`; `colorSpace = SRGBColorSpace` for display textures, `NoColorSpace` for alpha-only maps.

## Glass bottle (solid of revolution)
- Trace the profile from a `u -> r` table, sample every 2 units with linear interpolation, then Gaussian-smooth the radius (sigma ~9px, window ~30px) and leave the base untouched. A spline overshoot leaves a visible ridge where the body meets the shoulder.
- Shell: outer profile + punt dome, `MeshPhysicalMaterial{color:0x000000, roughness:0.02, transparent:true, blending:AdditiveBlending, depthWrite:false}` — it contributes highlights only and never washes out the liquid.
- Sauce: same profile inset ~2.2 units, closed at both ends, `transmission:0.96, roughness:0.06, ior:1.38, thickness:2R`. Leave `transparent` **false** on a transmission material.
- Wax cap: custom grid (angle x axis) with a per-angle drip offset; `computeVertexNormals()`; `MeshPhysicalMaterial` + clearcoat for glossy wax.
- Label: open `CylinderGeometry(R+0.8, R+0.8, 230, 128, 1, true, thetaStart, thetaLength)` + `alphaMap`. **`side: FrontSide`** — `DoubleSide` shows the mirrored back-face text through the glass and reads as a bug.

### The transmission pitfall that eats an afternoon
Transmitted colour ≈ `diffuseColor * attenuation * background`. A saturated sauce colour (`#f06414`) plus `attenuationDistance ~3R` and `thickness = 2R` multiplies down to an opaque painted bottle: the giant word behind it disappears. There is no error, the material just looks wrong.
- Diagnose by setting a control: `transmission=1, thickness=0, color=white, emissiveIntensity=0`. If the background appears through the mesh, the pipeline is fine and the numbers are the problem.
- Fix by shortening the ray and lengthening absorption: `thickness ≈ 0.45*(2R)`, `attenuationDistance ≈ 2.6*3R`. Still reads as a rich coloured liquid, but the page behind is legible. Say which numbers you changed and why in the final report — a spec that says "genuinely see-through" and also pins physical constants is self-contradictory, and legibility wins.
- Backlit glow: `onBeforeCompile` -> replace `#include <emissivemap_fragment>`, multiply `totalEmissiveRadiance` by `pow(clamp(dot(normalize(normal), normalize(vViewPosition)),0,1), 2.6)`. Above ~0.35 intensity it flattens the refraction; 0.2–0.3 keeps the glow without hiding what is behind.

## Canvas text with a cap-height system
- `capRatio = measureText('H').actualBoundingBoxAscent / fontSize` (~0.735 for Anton). Size a line by a target cap height: `fontSize = cap / capRatio`; baseline = `capCentre + cap/2` (alpha baseline).
- Fit a headline to an exact ink width: measure at 200px, `fs = 200 * targetW / (actualBoundingBoxLeft + actualBoundingBoxRight)`, then place with `x = inkLeft + actualBoundingBoxLeft`.
- `ctx.letterSpacing` works in Chromium and resets with `'0px'`; wrap long copy with your own word-breaker, not `fillText`.

### Pixel-accurate DOM text (the margins trap)
Absolute-positioned `h1/h2/p` still take the UA `margin-block` into the offset — an `h2` lands ~150px low at `font-size:189px` and looks like a maths bug. Always `margin:0;padding:0` in the `.front` reset class.
- Then place by cap height with **canvas** metrics, not `Range.getBoundingClientRect`: a Range returns the *line box*, so `h/2` is `fs/2` and text sits high by `(fs-cap)/2`.
  ```js
  fs = cap*S/capRatio; lineHeight=1
  m = measureText(text, fs)           // canvas, same font stack
  dyBaseline = (fs - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent))/2 + m.fontBoundingBoxAscent
  top = Y(cy) + cap*S/2 - dyBaseline
  left = X(left) + m.actualBoundingBoxLeft           // right-align: X(right) - m.actualBoundingBoxRight
  ```
  Deriving DOM and canvas text from the same metrics is what keeps the two layers registered when the viewport resizes.

## Flavour / state wipe shader
- Hero plane = `ShaderMaterial` with 3 textures per state (static bg+copy, white-on-transparent word mask, overlay badge) x 2 states, plus the two word colours.
- Edge sweeps `mix(1.12,-0.12,pw)` with a wave term; `onNew = step(edge, uv.x)`; sample old at `uv + (pw*0.30 + bend, 0)` and new at `uv + (-(1-pw)*0.22 + bend, 0)`, zero samples outside 0..1; composite base -> old word -> new word -> overlay; finish with `#include <colorspace_fragment>`.
- Reuse two texture sets, alternating which one is "current"; no need to rebuild the wipe textures per switch.
- DOM colour roll-in: give each front element a threshold `pAt = (1.12 - x_uv)/1.24` and flip its colours when `pw >= pAt` (CSS `transition: color .35s, background-color .35s`).
- Autoplay timer: re-arm in the frame loop with `if (!reduced && sc<0.25 && !timer && !switching) arm()` — arming only on switch completion means autoplay dies permanently the first time the user scrolls past the trigger.

## UV-cropped sprite planes
Modify the `PlaneGeometry` uv attribute once instead of cloning textures: `u' = cx + w*u`, `v' = 1 - cy - h*(1-v)` (texture `flipY` convention), then scale the mesh by design px. Keep one shared `MeshBasicMaterial{alphaTest:0.5}`. Parallax: `screenY = restY + i*vh - scrollY - d*(p-1)` with `d = scrollY - i*vh`, so it is a pure function of scroll and reverses cleanly.

## Verification loop (this is the part that finds the bugs)
1. `python -m http.server` in the folder — ES modules + import maps do not run from `file://`.
2. `cdp('Page.bringToFront')` before any measurement. An occluded local tab throttles rAF to a stall: `renderer.info.render.frame` does not advance over 2 s and screenshots show stale frames that make working features look broken. Sample the frame counter twice 2 s apart to get real fps.
3. Screenshot per scroll stop (`window.scrollTo(0, i*vh)` + ~1 s) and always copy `capture_screenshot()` output to a distinct filename — the helper reuses one temp path and silently overwrites.
4. For a fast timeline, loop `cdp('Page.captureScreenshot', format='png')` and base64-write to disk; each call is ~0.3–0.6 s, so a 1.35 s animation gives 3–4 distinct phases, not 8.
5. Stitch the frames into one contact sheet with PIL (`0.5` scale, 2x2) and look at it once — four full-page screenshots in one image beats four vision calls.
6. When a pinned object looks misplaced, do not guess: project it (`new Vector3().setFromMatrixPosition(group.matrixWorld).project(camera)`) and print base px, length and `visible`. Twice this session the "missing bottle" was a switch frame or an occluded tab, not a layout bug.
7. Expose a temporary `window.__dbg = {bottle, renderer, scene, camera, heroUniforms, SW}` to tune materials live at the prompt, then delete it before delivery (`grep __dbg`).
8. Ship the file outside the pruned scratch dir and hand over a preview PNG plus the exact `python -m http.server` command.
