---
name: ui-forms
description: "Use when building or reviewing a form or multi-step form."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
metadata:
  hermes:
    tags: [ui-ux, forms, validation, accessibility, vietnamese]
    related_skills: [ui-motion-craft, ui-selection-and-scores, ui-visual-design]
---

# UI forms: validation, focus, Vietnamese input

Runnable reference: `C:\UI_UX_Builder\UI_UX_Builder\components\neutral\form\stepper-form\` (`demo.html` + `Component.jsx`, tested in React 19 StrictMode).

## When to Use

- Building sign-up, contact, checkout or any multi-step form.
- Reviewing validation, error messages, focus handling or password rules.
- Any form where users type Vietnamese (names, passwords with diacritics).

## Validation timing

1. Show an error only after the field was left (`touched`), never while the user is still typing the first time. Once shown, update it live so it disappears as soon as the value is valid.
2. On Next/Submit: mark every field of the step touched, shake the invalid ones once, move focus to the first invalid field, and announce the messages in an `aria-live="polite"` region.
3. Server checks (email taken) run on blur and block the Next button only while pending and only on the step that owns the field.
4. Error message = what to do, in the user's language ("Email chưa đúng dạng, ví dụ ten@example.com"), plus `aria-invalid` and `aria-describedby` pointing at it. Colour is never the only signal.
5. Server failure: keep all input, show the message in a `role="alert"` box, restore the button.

## Vietnamese input

- Password rules must be Unicode: uppercase `/\p{Lu}/u`, lowercase `/\p{Ll}/u`, digit `/\p{N}/u`, symbol `/[^\p{L}\p{N}]/u`, length `[...pw].length`. ASCII rules (`[A-Z]`, `[^A-Za-z0-9]`) miss "Đ" and count "à", "ẹ" as symbols: measured `mậtkhẩuđẹp1` scored 3/4 (passes) with ASCII vs 2/4 with Unicode.
- The given name is the LAST word ("Nguyễn Văn An" -> "An"): `name.trim().split(" ").pop()`.
- Name validation: `trim().length >= 2`; never restrict to `[a-zA-Z]`.
- Normalise to NFC before splitting labels into characters (`label.normalize("NFC")`).

## Inputs

- Input font-size >= 16px: iOS Safari zooms the page when focusing a field with smaller text.
- Floating label: 16px scaled `.75` = 12px when raised (15 x .76 = 11.4px is too small).
- Field boundary needs >= 3:1 against its background (WCAG 1.4.11): use a strong border token (measured `#71717A` = 4.83:1 on white), not the decorative hairline (`#E4E4E7` = 1.27:1).
- Password strength: bars + visible word (Yếu / Trung bình / Khá / Mạnh) + checklist; not colour alone.
- Multi-step on narrow screens: show only the current step label; hide the others sr-only (measured: three labels overflowed at 375px).

## Focus and DOM pitfalls

- Chrome fires `blur`/`focusout` on a focused element that is removed from the DOM. When a step re-render removes the email field, that stray blur re-ran the email check and disabled Next on the following step for 0.7s. Guard with `if (!event.target.isConnected) return`.
- `querySelector("a:checked, a")` returns whichever comes first in DOM order, not the first selector. Try selectors one by one to focus the checked radio before the first one.
- After going to a step with a radio group, focus the checked option, not the first.
- Restarting a CSS animation by changing a React `key` remounts the input and drops focus mid-typing; alternate two identical keyframe classes instead (see `ui-motion-craft`).
- Never concatenate user input into `innerHTML` (success screens included); use `textContent`. Escape `&` and `"` when writing a value attribute.
- Collapsed panels (menus, accordions) must be `inert` so Tab cannot land on hidden fields or links.

## Review checklist

- [ ] Errors appear after blur, update live, disappear when fixed.
- [ ] Submit with empty fields: shake once, focus first invalid, live region speaks.
- [ ] Vietnamese test: name "Nguyễn Văn An", password "mậtkhẩuđẹp1" (must be rejected), "Đàlạt-2026" (accepted).
- [ ] Server check: spinner, button blocked only while pending, message on the right field.
- [ ] Server error: alert box, inputs kept, button restored.
- [ ] Inputs >= 16px, field borders >= 3:1, 375px no overflow.
- [ ] `<img onerror>` typed into a text field does not execute anywhere.
- [ ] Reduced motion: no shake/slide; waiting spinner may keep spinning (it is information), slower.

## Sources

- `Kedhareswer/21stdev-my-components` `cascade-signup-form` (no licence: ideas only, rewritten). Note `learn/notes/2026-12-09-21stdev-batch-1/` in the UI_UX_Builder repo.
