# Client discovery kit (printable worksheet + visual demo boards)

Use this when a real client (often non-technical) gives a 1–2 hour meeting before any UI code: you need questions, a place to write answers, and pictures the client can point at. The kit is a **deliverable folder**, not a slide deck: worksheet + figure board + real-site reference board + Figma-import board.

## Deliverables

| File | Purpose |
|---|---|
| `01_Discovery-Worksheet.pdf` | A4, 10 pages: 5 critical questions + ~30 follow-ups, tick boxes, note lines, `FIG` tags pointing to a frame. Print two copies (one to write, one for the client). |
| `01_Discovery-Worksheet.docx` / `.doc` | Editable Word twin, 11 pages: type into `GHI CHÚ`; 5 questions/page. `.docx` is primary; `.doc` only if the user literally asks for that extension. |
| `02_Figure-Board.html` | One browser page with 12 fixed-width artboards: 3 navbar variants, 3 homepage directions, catalogue grid, product detail, about/credentials, palette, components, sitemap. |
| `02_Figure-Index.pdf` | 2-page A4 thumbnail index of the 12 frames; use when a laptop is not open. |
| `03_Reference-Board.pdf` | 2 pages, 6 real websites, horizontal cards with screenshot + URL + `ĐÁNG LẤY` + `HỎI CÔ`. Use when the client cannot imagine “what I want”. |
| `figma-board.svg` | 4×3 board with 12 base64 thumbnails; drag once into Figma. Flat overview only. |
| `editable-svg/` | 12 one-frame SVG wireframes: vector `<text>`/`<rect>`/`<g>`, Inter font, gray image placeholders. Drag each into Figma for editable layers. |
| `figma-png/` | 12 full-size PNG frames (1440px wide) for individual drag/placement or visual reference. |
| `notes/Facilitator-Guide.md` | 120-minute run sheet, fallbacks when the client cannot choose, tech-to-behaviour translation table. |
| `notes/Figma-Import.md` | Exact drag/import steps, font/placeholder fixes, and when to choose SVG vs PNG. |
| `README.md` | File map, how to run the meeting, Figma import steps, what is illustrative. |

## Procedure

1. **Read the client documents first** (CV, palette images, logo, existing site/repo). Compute WCAG contrast for every text/background pair and flag any hex/RGB mismatch before designing. Do not ask what the documents already answer.
2. **Draft the question bank in client language.** 5 critical questions first; then ~30 grouped follow-ups. Each question gets: plain-language wording, a one-line `why` for you, discrete options, a recommended default, 2–3 note lines, and a `FIG` reference. Never use `web-app`, `backend`, `CMS`, `JSON`, `hreflang` with a non-technical client — ask the behaviour instead (table below).
3. **Build one `figures.html` with 12 fixed-width artboards.** Each `<section class="frame" data-frame="01-nav-flat" style="height:...px">` is exactly 1440px wide. Add a `?only=<name>` JS switch that removes the other frames for screenshotting. Use a shared token block (navy/white/lime/phthalo, 8px radius, Be Vietnam Pro). Use real portrait, stock product images labelled “ảnh minh họa”, and generic partner labels — never real client logos without consent.
4. **Measure the real height before screenshotting.** Open the board with `browser_exec`, then `js('document.querySelector("[data-frame=01-nav-flat]").scrollHeight')` for every frame. Set the frame height to that measured value; fixed height + `overflow:hidden` clips lower sections silently. Re-measure after content edits.
5. **Export each frame** with headless Chrome:
   ```bash
   chrome --headless=new --disable-gpu --hide-scrollbars \
     --window-size=1440,<measured-height> --virtual-time-budget=6000 \
     --screenshot=figma-png/01-nav-flat.png \
     "file:///.../figures.html?only=01-nav-flat"
   ```
   Use a per-command `timeout` on Windows; one page can hang. Embed local `@fontsource` woff2 files instead of Google Fonts so offline/print rendering is deterministic.
6. **Build the A4 worksheet as print CSS, not a screenshot.** `@page{size:A4;margin:0}`, `.page{width:210mm;height:297mm;padding:14mm;page-break-after:always;overflow:hidden}`. Add a small page header/footer and page numbers. Print with `chrome --headless=new --no-pdf-header-footer --print-to-pdf=...`. Render every page with PyMuPDF (`fitz`) at ~110 dpi and inspect: `overflow:hidden` hides a clipped footer; check the last line of each page. Keep 2–5 questions per page; add a “Ghi chú tự do” block only if it fits. Then build the editable Word twin from the same parsed questions with python-docx: 11 pages, 5 questions/page, separate 0.5 cm notes table after each question. PDF is for printing, `.docx` for typing, `.doc` (`SaveAs FileFormat=0`) only when the user says that extension. Recipe: `docx` skill → `references/fillable-workbook.md`.
7. **Reference board:** capture 6 real sites at 1440×1000 with headless Chrome, crop the bottom ~100px to remove cookie banners, and lay out **2 pages × 3 horizontal cards** (72mm screenshot + text column). Card text: URL, what to borrow, one question to ask, “thích/không thích” checkboxes. Add `Ảnh chụp tham khảo nội bộ`, date, and “bản quyền thuộc website gốc”. Pick sites that load headlessly; skip bot-walled ones.
8. **Figma handoff — two different files.** Figma desktop has **no public API for creating nodes** in an open file. (a) Demo: `figma-board.svg` (4×3 base64 thumbnails) + the PNGs; drag once, flat image layers. (b) Editable: one SVG per frame in `editable-svg/`, built from vector `<rect>`/`<text>`/`<g>`, Inter font, gray image placeholders. Drag the `.svg` file itself, not Place Image (`Ctrl+Shift+K`); Figma converts text/rect/group to editable layers. This is not auto-layout/components; if text comes in outlined, switch to Inter or install the brand font. Test one frame first and say exactly what is editable and what is not.
9. **Organise and document:** root-level numbered files, `figma-png/`, `editable-svg/`, `assets/{fonts,img,refs}`, `notes/`, `source/` (build scripts), `README.md`. Remove QA renders from the deliverable root; keep only files the client/you need. Note every illustrative number, stock image and reference screenshot in README.

## 120-minute meeting flow

- 0–10: intro; confirm the three fixed constraints; do not re-ask them.
- 10–35: 5 critical questions.
- 35–55: products/photos/rights.
- 55–75: story/credentials/privacy.
- 75–100: navbar + visual A/B/C choices (open the frames here).
- 100–115: who updates, form destination, domain, deadline.
- 115–120: recap in the client's words; next steps.
- Keep ~20 minutes buffer spread through the meeting, not at the end. If the client cannot choose, show three frames and ask “which feels most like the way you talk to customers?”; default to the balanced option (one-level dropdown + product-first home) and explain why.

## Tech-to-behaviour translation

| Don't ask | Ask |
|---|---|
| web-app or website? | Do customers need login, cart, online payment or order admin? |
| CMS/JSON? | Do you want to add products yourself, or send them to Khoi? How often? |
| backend? | Which email receives the form? Do you want an auto-reply? |
| hreflang/SEO? | Should foreign visitors see English on Google, or just a language toggle? |
| animation library? | Stand still, fade, reveal on scroll, or hover cards? |
| hosting? | Do you already own a domain? Who holds it? |

## Pitfalls

- **Python `%` formatting meets CSS percentages.** A big HTML template formatted with `%` raises `ValueError: unsupported format character` on `100%`, `50%`, etc. Use `.replace("{{TOKENS}}", value)` placeholders or escape every percent as `%%`.
- **Raw `&` in SVG text breaks XML.** Escape titles/subtitles with `html.escape()`; validate the result with `xml.etree.ElementTree.parse` before delivering. Figma/Chrome stops rendering at the first entity error.
- **`loading="lazy"` makes automated image checks lie.** Gallery/print HTML should load images eagerly; assert every `img` has `naturalWidth > 0` before calling the page verified. Lazy images below the fold legitimately report zero.
- **Moving HTML between folders silently breaks relative assets.** Keep `assets/` and `figma-png/` as siblings of the HTML, or regenerate/print after moving. Re-check `document.images` broken list after any move.
- **Fixed-height artboards clip instead of failing.** Always measure `scrollHeight` and set the frame height; a 2,000px frame with 3,000px content renders a plausible but truncated screenshot.
- **Headless Chrome can hang on one site.** Wrap each capture in `timeout`; skip bot-walled pages rather than waiting. Check the screenshot with vision; a 17KB “Access Denied” page is not a reference.
- **Cookie banners and fraud notices pollute reference cards.** Crop the bottom of the screenshot or use `object-position: top` with a fixed image window; label the source.
- **Flat Figma board is not “editable”.** `figma-board.svg` with base64 `<image>` gives one flat image layer per frame. When the user asks to edit in Figma, ship per-frame vector SVGs (`<text>`/`<rect>`/`<g>`, Inter font, placeholder image rectangles) and drag the SVG itself; that gives editable text/shape layers, not auto-layout/components. State which file is which.
- **PDF-only is not a workbook when the user says “.doc”.** Ship `.docx` (primary) + legacy `.doc` (`SaveAs FileFormat=0`) + the print PDF. The Word twin needs table-based writing lines, not empty paragraphs with bottom borders; full recipe in the `docx` skill.
- **A4 page count is not proof of print quality.** Render the PDF to images and look at every page; `overflow:hidden` hides lost footers and clipped questions. Also check the last page for signature/notes blocks.
- **Do not show real brand logos/products in a mockup without consent.** Use generic labels (“GLOBAL RETAIL · US”) and stock images marked “ảnh minh họa”; ask for written permission before using Walmart/Decathlon/etc.

## Frame set that works for a product + profile brief

1. Navbar flat (5 items, no dropdown)
2. Navbar one-level dropdown (recommended)
3. Navbar mega-menu (more content, more clutter)
4. Home product-first
5. Home person-first
6. Home split hero
7. Catalogue grid + filter
8. Product detail (gallery/specs/RFQ)
9. About + credentials/timeline
10. Palette + type/contrast
11. Components/states
12. Sitemap/IA
