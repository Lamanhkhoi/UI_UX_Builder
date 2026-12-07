# Client assets: logos, CV, PDFs, palette

## Logo on white JPG -> transparent mark + favicon set
Run with `uv run -q --with numpy --with pillow python script.py`.
```python
a = np.asarray(Image.open(src).convert('RGB')).astype(float)
alpha = np.clip((255 - a.min(axis=2)) / (255 - 60), 0, 1); alpha[alpha < .02] = 0
rgb = np.clip((a - 255*(1-alpha[...,None])) / np.where(alpha>0, alpha, 1)[...,None], 0, 255)
im = Image.fromarray(np.dstack([rgb, alpha*255]).astype(np.uint8), 'RGBA'); im = im.crop(im.getbbox())
```
Pad to a square (4%), export `src/assets/logo-mark.png` (256) for the navbar, and for the favicon put the mark on a **white rounded tile** (`favicon.ico` 16-64, `favicon-48.png`, `icon-512.png`, `apple-touch-icon.png` on white): a navy-heavy mark disappears on dark browser tabs. Preview the mark on white and on navy at 16/32 px before wiring it. Ask for SVG/AI source if the client has it.

## CV docx -> PDF with Word (Windows)
Word COM attaches to the user's running Word: `Close`/`Quit` can shut their open documents and unsaved edits are lost. Before exporting, check `tasklist` for WINWORD.EXE and ask Khoi to save first; copy the docx to scratch and open the copy read-only; do not call `Quit()`:
```
powershell -NoProfile -Command "$w=New-Object -ComObject Word.Application; $w.Visible=$false; $w.DisplayAlerts=0; $d=$w.Documents.Open('<scratch>\cv.docx',$false,$true); $d.ExportAsFixedFormat('<repo>\public\files\X.pdf',17,$false,0); $d.Close(0)"
```
Render page 1 to PNG and look at it. Serve via `<a href download="Firstname-Lastname-CV.pdf">`. Tell Khoi the PDF exposes every phone/email in the CV.

## Reading client PDFs
`read_file` refuses when a page needs OCR (often only a scanned cover). Use `uv run -q --with pypdfium2 --with pillow python`: `get_textpage().get_text_range()` per page for text, `render(scale=1.6).to_pil()` for scanned pages. Extract: title/authors/affiliations, abstract, keywords, method numbers, section headings, and the **copyright page** (decides whether the file may be hosted).

## Docx
`read_file` on a .docx extracts text; images live in the zip at `word/media/` (unzip to scratch to see the portrait and its resolution).

## Palette contrast (WCAG AA 4.5 body / 3.0 large)
| Pair | Ratio |
|---|---|
| navy #0A2338 on white | 16.0 |
| navy on lime #30D848 | 8.4 |
| white on lime | 1.9 (never) |
| lime on navy / #161616 | 8.4 / 9.5 |
| white on #1C812B (lime darkened, text green) | 5.0 |
| white on blue #2787D8 | 3.8 (large/icons only) |
| white on orange #D87827 | 3.2 (fail); navy on it 5.1 |
Compute new pairs with the relative-luminance formula before assigning roles.
