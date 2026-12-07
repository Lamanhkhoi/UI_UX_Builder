# Heuristic evaluation report (Nielsen 10 + severity 1–4)

Shape of the deliverable, the evidence bar, and where the heavy findings usually sit on a
mature consumer product. Complements the review procedure in SKILL.md — that one is for
critique of mockups/UI, this one is for a ranked inspection report.

## Deliverable skeleton
For the list-only assignment (part 1) this skeleton is wrong — skip the scope/summary pages and lead
with the table: see "Ranked-table variation" below.
1. **Product & scope** — URL, screens inspected, viewport sizes, account state, what could not be reached and why.
2. **Method** — the 10 heuristics by name, the severity scale verbatim, one inspection pass with findings written down *before* ranking.
3. **Summary** — counts per severity + one line on what the distribution means.
4. **Findings table**, most → least severe.
5. **Priority fixes** (5–6) and **Limitations**.
6. **Appendix** — screenshots, one per finding, captioned with the issue number.

## Table shape that prints on Letter landscape
| # | Finding — what happens and why it is a problem | Where to find it in the interface | Heuristic(s) violated | Sev. | Recommended fix |

Widths for 11" landscape with 0.5" margins (10.0" usable): 0.32 / 3.05 / 1.95 / 1.80 / 0.45 / 2.23.
Body 8 pt, header 8 pt bold white on navy, severity cell filled (3 = `F8CBAD`, 2 = `FFE699`, 1 = `DDEBF7`),
optional zebra banding `F7F9FC`. Header row must repeat on every page. python-docx mechanics live in
`docx/references/landscape-report-layout.md`.

### Findings-only variant (5–10 items, no table)
When the brief says "just the Findings section" — audience is the team shipping the fixes — drop the
summary/priority/limitation scaffolding and give each finding its own block:

    Finding N. <title>
    Severity: 3/4      Heuristic violated: 1 — Visibility of system status
    Where: <screen> → <element> (<URL or viewport>)
    <one or two paragraphs: what happens on screen → which heuristic it breaks and why>
    Figure N. <cropped screenshot with the offending element outlined>
    Suggestion for improvement. <one concrete change + a named product that already does it>

- Cap at the 5–10 most severe; push the long tail into "Other issues noted (not elaborated)" with the
  severity in parentheses, so the extra work stays visible without diluting the argument.
- Read the example report the brief points at and copy its headings verbatim (`Finding N:`,
  `Severity: x/4`, `Heuristic Violated:`). A nicer structure of your own is a rubric miss.
- Assume the reader has never taken the course: one clause of definition per heuristic in Nielsen's
  own words, quoted, plus the pointer (nngroup.com/articles/ten-usability-heuristics/).
  Paraphrased-and-unquoted definitions read as your own invention.

### Ranked-table variation (assignment part 1 / audit list)
The other assignment shape is the list itself: no finding blocks, no screenshots — one print-ready table.

- **Table on page 1.** A title/scope page in front reads as "there is no table here" to a grader or an
  LMS text preview; that exact layout has failed a submission. Title block ≤3 lines, one-line severity
  legend above the table, scope/method/limits *below* it.
- **15–18 rows**, each personally reproduced. The rubric floor is 10; every extra row is another chance
  to be caught asserting something you did not verify.
- **Five columns**: `# | Issue — what is wrong and why it matters | Where in the interface |
  Heuristic(s) violated | Sev.` For 11" landscape with 0.45" margins (10.1" usable): 0.36 / 4.52 /
  2.52 / 2.12 / 0.48. No recommendation column — the fix belongs to the separate findings brief.
- **17 rows in two pages**: issue text 8.2 pt, location/heuristic columns 7.9 pt, cell margins 26 twips
  vertical / 60 horizontal, line spacing 0.87, `cantSplit` per row, header row repeating. Tune by
  exporting and reading the page count, not by eye — three pages with a half-empty last page reads as
  unfinished.
- Close with "how the list was produced", "how severity was assigned", limits, and a
  coverage-of-heuristics mini-table (N1–N10 → issue numbers): it proves the heuristics were applied
  systematically and costs a third of a page.

## Severity scale (state it in the report)
| 4 | catastrophe — imperative to fix |
| 3 | major — important; misleads or blocks the task |
| 2 | minor — fix if there is time; extra steps, doubt, irritation |
| 1 | cosmetic — no real usability impact |

Widely used products rarely justify a 4. Saying "no severity-4 issue was found" explicitly reads as
calibration; hunting for one to fill the scale reads as inflation.

## Evidence rules
- Quote the exact string from `document.body.innerText` ("Please provide an email in the input below."), never a paraphrase.
- Measure what you claim: overlay width vs viewport, number of interactive elements under 24×24 px, badge/chip state after applying a filter, the query param that proves a page reload.
- One cropped screenshot per finding; caption = what is visible + which issue it supports.
- Check copy against behaviour: a header that says "Join for Free" above a flow that demands purchase is a finding by itself (N1/N2), not marketing noise.
- Logged-out or otherwise partial access: put it under Limitations. A stated limitation costs nothing; a fabricated behind-login finding destroys the report.

## Per-screen probe list
- **Search** — garbage string, misspelling, zero-match facets, result count, filter apply (extra "View" click? page reload? scroll reset?).
- **Course/product page** — price/plan/trial disclosure before the CTA, promo banners vs primary action, auto-launching assistant panels, nested disclosure toggles with duplicate labels.
- **Auth / signup modal** — consent checkbox vs static ToS text, whether the field is visually marked on error, whether the message names the field, whether password rules are shown before submit.
- **Reviews / social proof** — sample size, sort and star filters, anonymised reviewers, "view more" leaving the page.
- **Help** — header entry vs footer-only link, FAQ answers that describe an action without linking to it, in-context help inside error modals.
- **404 / recovery** — global nav and search retained, distinct and accurate link labels, URL echoed back.
- **Mobile (390×844)** — breadcrumb collapsed to "⋯" (click it and read `aria-label` + `aria-expanded`
  before calling it dead: on Coursera it is a real button that opens the full path), tap targets below
  24 px, primary account action only inside the hamburger, promo banner pushing the title below the fold.

## Where severity-3s usually hide
Money/commitment disclosure, zero-result states that render as success, auto-launching overlays
with a consent card, consent turned implicit by a submit button, help that cannot be reached from
the header, and a 404 that strands the user.

## Cropped evidence (CDP clip + PIL outline)
One capture per finding, cropped to the element that proves it, with a thin red outline — not a
full-page PNG the reader has to hunt through.

- Coordinates: `getBoundingClientRect()` plus `scrollX` / `scrollY`. Viewport coordinates alone break
  the moment the page is scrolled.
- Capture only the region: `cdp('Page.captureScreenshot', format='png', captureBeyondViewport=True,
  clip={'x':x,'y':y,'width':w,'height':h,'scale':2}, response_timeout=40)` — the 5 s default fires on
  heavy pages.
- Draw outlines at `im.width / css_width`, never at the clip `scale`: with `deviceScaleFactor=2` the
  PNG is 4× the CSS box and 2× math lands the box off-target.
- Sticky headers bleed into any clip that starts above `scrollY + headerHeight`. Scroll so the whole
  clip sits below it (`window.scrollTo(0, clipY - 150)` for a ~100 px header) instead of cropping it
  out afterwards.
- Look at every crop before it ships. A dialog can measure correctly while the pixels show only the
  page behind it (drawer mid-animation, stale element) — if the element is not in the capture, make
  no claim about its contents.
- Keep annotation text out of dense areas: a red label bar over a form hides the exact string being
  quoted. Box-only for crowded screens; put the explanation in the figure caption.

## Reporting pitfalls
- Do not call an overlay "blocking" unless you measured that it cannot be dismissed — report coverage and dismiss path instead, or drop to 2.
- Re-read live copy right before writing: banners, discounts and "ends in N days" strips rotate
  mid-session. Evidence that no longer reproduces goes to the secondary "other issues" list.
- Never fill unknown metadata (student ID, contact address) with a plausible placeholder; leave it
  blank and ask.
- Pair each finding with a named product that already solves it (edX/Udemy price beside the CTA,
  Amazon result counts and review filters, Intercom/Drift collapsed launcher). "Improve it" is not a
  suggestion; a pattern the team can open in another tab is.
- Rank last, but re-read each row afterwards: severity must match the description you wrote.
- Keep the fix column one sentence and actionable ("show price and plans under the CTA"), not a redesign essay.
- **Never assert a control is missing, unlabelled or dead from a screenshot.** Query the DOM for tag,
  `aria-label`, `role`, `aria-expanded`, then click it. A breadcrumb "⋯" that looked inert was a real
  button ("Open and close list of hidden breadcrumb links") opening a path sheet, and the false claim
  had already shipped in a report.
- **Check `img.naturalWidth === 0` before reporting a broken logo, overlapping alt text or a missing
  image** — a failed asset in your own session renders the alt string over the layout and looks exactly
  like a production bug.
- **Footers and nav are often lazy-rendered**: `innerText` comes back empty until scrolled into view.
  Scroll to the bottom and re-read before writing "links are hidden behind an accordion".
- **Verify the export, not the source.** `pymupdf` `get_text()` on the shipped PDF must contain the
  header row and the highest row number; count the rows programmatically and render a page or two to
  look at. A text-based PDF survives an LMS preview; an image-only export does not.
- Export through Word COM `DispatchEx("Word.Application")` + `SaveAs(pdf, FileFormat=17)`
  (`ComputeStatistics(2)` = page count); `Quit()` after `Close()` can raise an RPC error although the
  file is already written. `python-docx` may be absent from the harness venv —
  `python -m ensurepip --upgrade` then `python -m pip install python-docx`.
- Ship `.docx` + `.pdf` under identical names and move earlier versions into a `superseded/` folder in
  the same delivery directory: uploading the wrong version is a real failure mode.
