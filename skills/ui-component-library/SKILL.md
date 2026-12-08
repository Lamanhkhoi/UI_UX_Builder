---
name: ui-component-library
description: "Use when building or theming a reusable component set."
version: 1.5.0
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

## 10. Style layer is geometry, theme layer is colour

The clean cut is **theme = colour, style = shape**. shadcn ships one component
API with 8 style files; measured from `registry/styles/style-*.css`, the `default`
button is:

| style | default | lg | radius | text |
|---|---|---|---|---|
| mira | **28px** | 32px | md | 12px |
| nova | 32px | 36px | lg (8px) | 14px |
| lyra | 32px | 36px | **0** | 12px |
| rhea | 32px | 36px | 2xl | 14px |
| vega | 36px | 40px | md | 14px |
| maia / luma | 36px | 40px | **pill** | 14px |
| sera | **40px** | 44px | **0** | 12px |

Same props, same variant names: 28 → 40px height (1.43×), 0 → pill radius.
That is why a style must not be built from token values — height, padding,
radius and font size belong to the style layer. Practical test before claiming
"changing one file re-skins everything": render the same markup under two style
blocks and read `getBoundingClientRect().height` + computed radius. Ours:
`learn/notes/2026-12-09-shadcn-ui/demo.html` (28 / 36 / 40px measured).

Colour compression note: `destructive` in mira is `bg-destructive/10` +
`text-destructive`, not a solid red block — a solid danger fill competes with the
primary CTA for the same attention slot.

## 11. Registry: distributing a set without copy-paste

A registry has two forms: **source** (authored `registry.json`, may use
`include`) and **built** (`public/r/*.json` for consumers).

```json
{
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  "name": "acme", "homepage": "https://acme.com",
  "items": [{
    "name": "login-form", "type": "registry:block",
    "dependencies": ["zod"],
    "registryDependencies": ["button", "input"],
    "files": [{ "path": "blocks/login-form.tsx", "type": "registry:block" }],
    "cssVars": { "light": { "brand": "oklch(0.62 0.18 250)" } }
  }]
}
```

Rules that matter:

- `registryDependencies` are **item addresses**, not paths: `button` = official
  shadcn, `@acme/card` = namespace, `owner/repo/item#ref` = GitHub. Never `./bar`.
- An address ending in `.json` is treated as a **file path**, not an item.
- Item types: `registry:ui|block|lib|hook|file|page|theme|style|font|item`.
  `registry:file` and `registry:page` require a `target`.
- `cssVars` ships `light`/`dark` overrides so a component arrives with its theme.
- GitHub registries: **resolve the ref to a commit SHA first** (`git ls-remote`)
  and read every file at that SHA. `raw.githubusercontent.com` caches branch-like
  refs for minutes, so a multi-file install can mix two commits.
- Duplicate item names fail across the whole resolved registry — good, it means
  `include` splits files without silently shadowing.

Preview before writing, always through the CLI (never fetch raw files by hand):
`add <item> --dry-run`, `--diff <file>` (implies dry-run, also diffs `globals.css`),
`--view` to read source, `registry validate`. Preset switching has three modes —
`apply` (overwrite all), `init --force --no-reinstall` + smart merge (keep edits),
or skip (config only).

**When it's worth it:** a registry pays off once the set is shared across more
than one project or more than ~2 consumers. Below that, a component folder plus a
README beats the JSON plumbing.

## 12. Overlays: bốn thứ không được thiếu

Overlay là chỗ dễ sai nhất, và sai theo kiểu không nhìn thấy bằng mắt. Mọi overlay
đóng-mở phải có đủ:

| Thứ | Nếu thiếu thì | Cách kiểm |
|---|---|---|
| Focus trap (Tab/Shift+Tab quẩn trong panel) | Người dùng bàn phím lạc ra trang sau | bấm Tab 12 lần, đọc `panel.contains(document.activeElement)` |
| `inert` lên nền (không dùng `aria-hidden`) | Screen reader đọc cả trang; hoặc Chrome chặn `aria-hidden` vì con đang focus | `el.focus()` vào nút nền phải **không** đổi `activeElement` |
| Trả focus về trigger khi đóng | Mất chỗ, phải Tab lại từ đầu | `document.activeElement === trigger` sau khi đóng |
| Scroll lock + `padding-right` = bề rộng scrollbar | Trang nhảy ngang 15px khi thanh cuộn biến mất | đọc `getComputedStyle(html).paddingRight` và `scrollY` |

Menu/tooltip thì ngược lại: **không** bẫy focus. Menu nhận focus rồi arrow di chuyển,
`Tab`/`Escape` đóng và trả focus. Tooltip không nhận focus gì cả, và `aria-describedby`
chỉ gắn **khi đang hiện** (gắn vĩnh viễn = screen reader đọc thừa).

Thời gian: dialog enter 250ms / exit 150ms; menu mở 150 / đóng 120; tooltip hover 400ms,
focus **ngay**. Đóng luôn nhanh hơn mở vì lúc bấm đóng người dùng đã quyết.

## 13. Verify tự động: một lệnh cho cả thư viện

`tools/a11y-check/` (axe-core 4.14 + puppeteer-core, dùng Chrome/Edge có sẵn — không tải
Chromium 300 MB) chạy mọi `demo.html` + `gallery.html`:

```bash
cd tools/a11y-check && npm run verify     # exit 1 nếu có file lỗi
npm run verify -- --only dialog           # 1 file
node verify.mjs --full                    # cả minor/moderate
```

Mỗi file: lỗi console · tràn ngang ở 375/768/1280 (`scrollWidth > clientWidth`) ·
axe WCAG 2.1 AA (mặc định chỉ `serious`/`critical`). Lần chạy đầu bắt được **3 lỗi
contrast thật** trong repo mà mắt không thấy: `opacity: .6` trên field disabled, `code`
không nền trên hero có blob tối, chữ trắng trên `hsl(h 34% 42%)` ở hue vàng.

## 14. Verify a component trước khi ship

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
- **Grid child with long content overflows the page.** A `<pre>` block (or a wide
  table) inside `display: grid` pushed a demo to `scrollWidth` 750 on a 375px
  viewport: grid children default to `min-width: auto`, so the track grows instead
  of the block scrolling. Fix: `grid-template-columns: minmax(0, 1fr)` plus
  `min-width: 0` on the child, and wrap wide tables in `overflow-x: auto`. Flex
  rows have the same trap (`min-width: 0` on the flex item).
- **`inert` chặn người dùng, không chặn `element.click()`.** Test kiểu `btn.click()`
  sẽ "mở được dialog khi nền đang inert" và bạn tưởng component sai. Test bằng chuột
  thật (CDP `Input.dispatchMouseEvent`), hoặc kiểm `focus()` bị chặn.
- **`opacity` trên container làm fail contrast.** `opacity: .6` biến `--text-muted`
  (7.73:1) thành ~3.3:1 — axe bắt, mắt không. Disabled phải dùng màu muted + nền subtle
  cụ thể, không dùng opacity.
- **Focus event không bắn khi tab đang background.** `Page.bringToFront` trước mọi test
  focus, nếu không `activeElement` đổi mà `focusin` không chạy và tooltip không hiện —
  tưởng component lỗi.
- **`hidden` không ẩn được element đã có `display`.** Menu đóng vẫn hiển thị vì
  `.ui-menu { display: grid }` có specificity cao hơn `[hidden]` của UA stylesheet.
  Triệu chứng: `el.hidden === true` mà `getComputedStyle(el).display === "grid"` — đọc
  property không thấy gì, ảnh chụp mới thấy hai menu chồng nhau. Luôn thêm
  `.x[hidden] { display: none }` và kiểm bằng `el.checkVisibility()` (kiểm cả
  display/visibility), đừng đọc `el.hidden`.
- **Overlay absolute bị cắt khi có `overflow: hidden` ở tổ tiên.** Thêm chế độ `portal`:
  `createPortal` + `position: fixed` + toạ độ tính từ `getBoundingClientRect`, kẹp viewport 8px,
  lật hướng khi thiếu chỗ. Nhớ reset `inset` của chế độ absolute, nếu không menu lệch đúng
  bằng chiều cao trigger.
- **Đóng popup ở mọi `scroll` là bug tự gây.** `focus()` vào item đầu làm container
  `overflow: hidden` tự cuộn để lộ item → `scroll` → menu đóng ngay khi vừa mở. Triệu chứng:
  menu trong khung `overflow` **không bao giờ mở**. Với popup absolute (nằm trong anchor) cuộn
  không làm nó trôi → đừng đóng; chỉ popup `fixed` mới cần tính lại toạ độ.
- **WebKit chặn CSS qua `file://`** ("Cross origin requests are only supported for HTTP").
  Muốn test Firefox/WebKit (Playwright) phải phục vụ qua HTTP — script `verify-browsers.mjs`
  dựng server nội bộ, đừng dùng `file://`.
- **Copying the shadcn `asChild` API into a non-Radix codebase.** Without
  `Slot`, use an `as` / `render` prop; keep `type="button"` as the default so a
  button inside a form doesn't submit it.

## Sources

- shadcn/ui — MIT, https://github.com/shadcn-ui/ui commit `c666d3c`:
  `skills/shadcn/design-system.md` (role mapping, radius pinning, type
  utilities, focus),  `skills/shadcn/customization.md` (variable layers,
  dark mode, update workflow), `skills/shadcn/registry.md` (registry.json,
  item types, address schemes, GitHub SHA pinning), `skills/shadcn/cli.md`
  (dry-run/diff/view, preset switching), `skills/shadcn/design-system-page.md`
  (page outline, pinned states via `data-preview`, edge-case table),
  `apps/v4/registry/bases/radix/ui/*.tsx`
  (data-slot API), `apps/v4/registry/styles/style-*.css` (structure/skin split,
  8 styles: vega, nova, maia, lyra, mira, luma, rhea, sera).
- Our implementation: `components/neutral/{action/button,data-display/badge,feedback/alert,form/field}/`.
