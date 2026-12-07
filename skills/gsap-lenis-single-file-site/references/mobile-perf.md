# Mobile Lighthouse with GSAP + Lenis + preloader

## Measured (Prisca build, Lighthouse 12, simulated 4G)
| page | desktop Perf | mobile Perf | mobile LCP | CLS |
|---|---|---|---|---|
| Home (after CLS fixes) | 90 | 68 | 5.9 s (LCP = hero h1) | 0.001 |
| About (after fixes) | 90 | not re-run | | 0.012 desktop |

CLS fixes alone took Home mobile 44 -> 68 (see SKILL.md pitfalls). The rest is LCP.

Variance: the same Home build scored mobile 68 (TBT 220 ms) and later 56 (TBT 690 ms) on this laptop, and
desktop 85-90. Lighthouse on a busy dev machine swings 10+ points; run 3 times and report the median, or
report the range. Colour changes do not move performance.

## Why LCP is late
The LCP element is the hero headline. It only paints when: fonts ready (capped wait) -> 5 deferred CDN scripts
executed -> `is-loading` removed -> SplitText line reveal finishes. Every step is on the critical path.

## Levers (untested here; try in this order, re-measure after each)
1. Do not hide the hero headline before JS: render it visible, and only run the line reveal on desktop
   (`matchMedia('(min-width:1024px)')`) or when `navigator.connection.saveData` is false.
2. Skip the preloader on mobile / coarse pointers (conflicts with briefs that require it: ask first).
3. Preload the one display font file used above the fold (`<link rel=preload as=font crossorigin>`) and
   reduce the Google Fonts request to the weights actually used above the fold.
4. Load DrawSVG/SplitText only after first paint (inject script tags in `requestIdleCallback`).
5. Hero image: keep `fetchpriority=high` + `imagesrcset` preload with `w=640` for mobile.

Report the trade-off to the user instead of silently dropping a brief requirement.
