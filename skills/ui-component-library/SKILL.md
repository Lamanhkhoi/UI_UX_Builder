---
name: ui-component-library
description: "Use when building or theming a reusable component set."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UI, DesignSystem, Tokens, Components, Theming]
    related_skills: [ui-visual-design, ui-forms, ui-anti-slop, ui-selection-and-scores]
---

# Component library architecture

How to structure a reusable component set so one token change re-skins everything
and no component fights the next. Distilled from **shadcn/ui** (MIT, commit
`c666d3c`) — `skills/shadcn/{design-system,customization}.md`,
`registry/bases/*/ui/*.tsx`, `registry/styles/style-*.css` — rewritten for our
plain-CSS/React setup, with two bugs we hit ourselves.

## When to Use

- Adding a component to `components/` that other screens will reuse.
- A brand/DESIGN.md must be applied across an existing set of components.
- Button and input heights drift, or a component looks different in two screens.
- Writing a form, control or overlay that has to match neighbours.
- Skip for one-off marketing sections.

## 1. Split structure from skin

shadcn v4 keeps the component as **structure + variant names**, and puts every
visual value in a style file:

```tsx
// component: names only, no colours, no sizes
variant: { default: "cn-button-variant-default", outline: "cn-button-variant-outline" },
size: { default: "cn-button-size-default", sm: "cn-button-size-sm" },
```

```css
/* style file: the values */
.cn-button-variant-default { @apply bg-primary text-primary-foreground hover:bg-primary/80; }
.cn-button-size-default { @apply h-7 gap-1 px-2 text-xs/relaxed; }
```

Why: a new brand = a new style file, zero component edits. We do the same with
plain CSS — `.ui-btn` (structure) + `[data-variant]` / `[data-size]` (skin).
Never write a hex, a font size or a height inside the JSX.

## 2. Data attributes are the internal API

Every component tags itself: `data-slot="button"`, `data-variant`, `data-size`,
`data-invalid`, `data-disabled`. Then CSS and tests select on **data**, not on
utility classes:

```css
[data-slot="field"][data-invalid="true"] .ui-field__control { border-color: var(--danger); }
```

It survives refactors (class names change, data contract does not), and it makes
`page.locator('[data-slot=button][data-variant=outline]')` possible in tests.

## 3. Two token layers, one direction

```css
:root { --background: …; --foreground: …; }        /* raw values, light */
.dark { --background: …; }                          /* overrides */
@theme inline { --color-background: var(--background); }  /* utility mapping */
```

Components consume **role variables only** (`--bg`, `--text`, `--border`,
`--accent`, `--on-accent`, `--danger`, `--success`). Mapping table from a brand
spec to roles: canvas→`--background`, ink→`--foreground`, CTA fill→`--primary`,
CTA text→`--primary-foreground`, hover fill→ a new `--primary-active`,
secondary→`--secondary`, soft band→`--muted`, descriptive text→`--muted-foreground`,
ghost hover→`--accent`, card→`--card`, popover→`--popover`, hairline→`--border`,
field border→`--input`, focus→`--ring`, error→`--destructive`.

Anything without a slot gets its own variable **and** a `@theme inline`
registration, otherwise the utility class silently doesn't exist.

## 4. Radius: pin, don't derive

`--radius` + multipliers (`calc(var(--radius) * 0.8)`) is fine when the brand has
no scale. When the brand *does* define one, pin each step so the class used by
each component lands on the brand value:

| Class | Used by | Typical |
|---|---|---|
| `rounded-sm` | accents | 4px |
| `rounded-md` | menu/select items | 6px |
| `rounded-lg` | buttons, inputs, tabs | 8px |
| `rounded-xl` | cards, dialogs | 12px |
| `rounded-2xl` | toasts, large containers | 16px |
| pill | badges | 9999px |

Verify what the components actually use before editing:
`grep -ohE "rounded-[a-z0-9]+" <ui>/*.tsx | sort | uniq -c`.

## 5. Type scale as utilities, not `--text-*`

Real trap from the source: `--text-*` theme keys break under `cn()` — it treats
unknown `text-*` classes as **colours** and drops one when they sit beside
`text-muted-foreground`. Define `@utility type-*` instead:

```css
@utility type-display-lg { font-family: var(--font-serif); font-size: clamp(34px, 3vw + 16px, 48px);
  font-weight: 500; line-height: 1.1; letter-spacing: -0.021em; }
```

Convert pixel tracking to `em` (`-1px / 48px = -0.021em`) so the ratio holds as
the size shrinks. Never negative tracking under 16px.

## 6. Control heights move together

If the button is 36px, the input, select, tabs trigger and toggle must be 36px,
otherwise every form row is misaligned. Keep one source for it — in our set:
`--h: 36px` on `.ui-btn` and `.ui-field__control`, `44px` for the `lg` touch size.
When you change one, grep for the others. (shadcn lists 10 files that carry the
same `h-8`; the drift is real.)

## 7. Focus: pick one language

- **Ring with alpha** (`ring-ring/30` + `border-ring`) for fields.
- **Solid outline with offset** (`outline: 2px solid var(--focus-ring);
outline-offset: 2px`) for actions — and if a reset set `outline: none`, win with
an **unlayered** rule, and cancel the ring shadow (`--tw-ring-shadow: 0 0 #0000`).
Careful: `outline: none` alone removes the indicator for keyboard users; always
replace it, never just remove it.

## 8. Keep variant names stable

Re-skin by editing values inside existing `variant`/`size` names. Add a variant
only when the brand defines a genuinely distinct recipe. Renaming `outline` →
`secondary-border` breaks every call site for zero visual gain.

## 9. Dark mode is a scope, not a global

`@custom-variant dark (&:is(.dark *))` means `className="dark"` on **any**
wrapper renders everything inside with dark tokens — useful for a dark footer or
featured pricing card on a light page. Don't restyle per-component for a dark
band; wrap it.

## 10. Verify a component before it ships

| Check | How |
|---|---|
| No runtime errors | `node tools/react-check/build.mjs entries/<name>.jsx`, `window.__errs` must be `[]` |
| Hover/active real | CDP `Input.dispatchMouseEvent` (dispatchEvent skips CSS :hover) |
| Keyboard | real `Tab`, then read `:focus-visible` and computed outline |
| Contrast | `tools/contrast.py`: text ≥ 4.5:1, control borders ≥ 3:1 |
| No overflow | 375 / 768 / 1280: `scrollWidth == clientWidth` |
| Page not stolen | `scrollY === 0` after load — a mounted overlay that focuses itself jumps the page |
| XSS | type `<img src=x onerror=…>` into inputs, must render as text |

## Pitfalls we hit ourselves

- **`box-sizing` is not uniform.** `<button>` defaults to `border-box` in
  Chromium; the `<input>` in our demo computed `content-box`, so a 36px field
  rendered **38px** and sat 2px lower than its button. Declare `box-sizing:
  border-box` inside the component — never rely on the host project's reset,
  because the component gets copied into projects with different resets.
- **`white-space: nowrap` + a long label overflows the page.** A 40-character
  button label pushed our demo 27px past a 375px viewport. Ship a truncate
  option (`.ui-btn--truncate` + inner label span) instead of removing `nowrap`
  (which wraps the label onto two lines and looks broken).
- **Forgetting to import the component's CSS in the harness entry.** The React
  build rendered with UA colours until the entry imported `styles.css`; the
  check passed `__errs = []` while the component was unstyled — a green test on
  a broken screen. Always screenshot too.
- **Copying the shadcn `asChild` API into a non-Radix codebase.** Without
  `Slot`, use an `as` / `render` prop; keep `type="button"` as the default so a
  button inside a form doesn't submit it.

## Sources

- shadcn/ui — MIT, https://github.com/shadcn-ui/ui commit `c666d3c`:
  `skills/shadcn/design-system.md` (role mapping, radius pinning, type
  utilities, focus), `skills/shadcn/customization.md` (variable layers,
  dark mode, update workflow), `apps/v4/registry/bases/radix/ui/*.tsx`
  (data-slot API), `apps/v4/registry/styles/style-*.css` (structure/skin split,
  8 styles: vega, nova, maia, lyra, mira, luma, rhea, sera).
- Our implementation: `components/neutral/{action/button,data-display/badge,feedback/alert,form/field}/`.
