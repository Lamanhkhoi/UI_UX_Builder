# Brief -> checklist -> evidence

Long build briefs (5k+ tokens) hide 60-100 hard requirements. Without a checklist, items slip silently
(in the Prisca build: hero image subject, mobile Lighthouse target, an unverified re-measure).

## At the start (one call, written to `_qa/checklist.md`)
One line per requirement, grouped by section of the brief:

```
- [ ] R12 hero headline: each sentence one line at 1440       | verify: screenshot + qa_lines
- [ ] R31 Lighthouse mobile Perf 85+                          | verify: lighthouse mobile json
- [ ] R40 no em/en dashes, no 100vh, no window scroll listener | verify: grep = 0
```

Then list **conflicts and risks** before coding, e.g.:
- mandatory preloader + many CDN libs vs mobile Perf 85+ -> likely miss; ask or state trade-off
- "verify every image" vs stock sites that block bots -> time-box, fallback, report gap
- personal names with diacritics not given in the brief -> assumption, must be flagged

## During QA
Tick each item only with evidence (number, file path, screenshot). Keep failing items visible.

## Final report template (Vietnamese for Khoi, technical terms in English)
1. Path to the artifact.
2. What was built (short).
3. QA table: check | result | evidence. Numbers only from runs made after the final edit.
4. **Not met / not verified** section, explicit, before the placeholder list. Never bury a missed target.
5. Placeholder checklist (images, SAMPLE, copy, assumptions such as names/diacritics).
6. One concrete next step for each unmet target (and whether it conflicts with the brief).
