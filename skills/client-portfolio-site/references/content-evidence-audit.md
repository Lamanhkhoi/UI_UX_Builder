# Auditing site content against the CV and evidence against a checklist

Use when Khoi asks to check that the portfolio matches the CV and that evidence images match the client's Evidence Checklist. Usually read-only: do not edit code, report only.

## Procedure
1. **Re-read repo state first** (`git log`, `git status`, `ls public docs`): Khoi often merges and adds assets between sessions, so earlier assumptions (branch, codes, folders) may be stale.
2. **Pick the sources of truth:** the CV docx in the repo (`read_file` extracts .docx text), the checklist docx (there may be two copies with different status columns; read both), all `src/i18n/locales/{en,vi}/*.json`, and `src/config/site.js` (evidence code -> file map). Note when the checklist names a CV version (e.g. `_v2`) that is not in the repo.
3. **Render every evidence file you need to read:**
   - Shrink images to <=1600px into scratch with Pillow (`ImageOps.exif_transpose` first) via `uv run --with pillow`, then `vision_analyze` each document. For dense small text use `region` on the ORIGINAL file, not the thumbnail.
   - PDFs: pypdfium2 render to JPG (scans have no text layer).
   - Event photos: combine 2-5 into one labelled contact sheet per code to save calls.
   - Coursera/LinkedIn certificate crops are often ~320px and unreadable; unzip the source `.pptx` (`ppt/media/*.png`) to get the full-res dashboard screenshots with title, issuer and completion month.
4. **Compare per checklist code** (table: code | result | issue): is the file the document TYPE the checklist asks for (diploma vs acknowledgement, ID badge vs contract, folder screenshot vs teaching schedule, cover vs ISBN/TOC page)? Do name, dates, issuer and title on the document match the card text and the CV? Is a code mapped to a file sitting in another code's folder, or a filename that contradicts its content (e.g. `Fall23` holding a Fall 2022 certificate)? Which CV lines have no evidence at all?
5. **Compare site text vs CV** field by field (dates, org names, counts) and list text that appears on the site but in no source: AI-written descriptions of events, thesis summaries, campus names. Check EN vs VI consistency of the same org name.
6. **Privacy/exposure sweep (always):** everything in `public/` is downloadable. Flag DOB, birthplace, student/staff IDs, diploma serials, transcripts with marks, salary/bonus emails, third parties' names and student IDs in Zoom screenshots, and internal docs (checklist, CV docx, pptx, HEIC, Office `~$` lock files in `dist/`). Check whether the GitHub repo is public (`curl -s -o /dev/null -w '%{http_code}'` on a raw file URL).
7. **Report** in Vietnamese: one-line verdict, privacy section first, per-code table, CV-vs-site differences with `file:line`, checklist inconsistencies, prioritised to-do. Offer the fix diffs; do not apply them. Delete scratch renders afterwards.

## Rules
- **Checklist highlight = intentionally omitted.** Khoi highlights checklist rows (yellow `<w:highlight>`) that have no image and are deliberately left off the site; `read_file` text extraction loses this. Unzip the docx and read `word/document.xml` per `<w:tr>` for `w:highlight` BEFORE judging, and exclude those rows. Audit only visible cards on two axes: image matches what the checklist row asks for, and card text claims nothing the image does not show. Still flag highlighted rows that do have a (misfiled) file, and unhighlighted rows with no file.
- A featured claim ("2 Excellent Lecturer Awards") needs evidence for every instance; a missing one is a top finding.
- When three sources disagree (CV, checklist, document), report all three values; never pick one silently.
- Describe evidence by what it literally shows ("Zoom screenshot", not "poster"; "acknowledgement of finishing the thesis", not "degree completion").
- Say "unreadable at this resolution, verify on the certificate link" instead of guessing a digit.
