# Stock imagery, time-boxed

## What failed (do not repeat)
- Guessing Unsplash photo IDs from memory: most return 200 but show unrelated subjects. 4 contact sheets, ~12 calls.
- unsplash.com search pages, `/napi/search` and `/photos/<slug>/download` are bot-walled (307 Unauthorized / "Something went wrong").
- IDs scraped from photo pages via web_extract (e.g. photo-1750340764233-...) were Unsplash+ / 404 on images.unsplash.com.

## Procedure (max ~4 calls)
1. Start from the verified table below.
2. For missing subjects, try one batch of candidate IDs: `curl -s -o thumbs/<id>.jpg -w '%{http_code}' "https://images.unsplash.com/photo-<id>?w=300&h=220&fit=crop&fm=jpg"`, build one HTML grid, screenshot it, review with vision in one call.
3. Still missing: use `https://picsum.photos/seed/<descriptive-seed>/1600/1000` (brief-sanctioned fallback) or the closest verified subject, mark `/* REPLACE */`, and report it as a gap. Ask the user for real photos when the subject matters (hero).
4. Write alt text from what the image actually shows, not what you wanted it to show.

## Verified by eye (Oct 2026, all return 200; append the query `?w=1600&q=80&auto=format&fit=crop`)
| id | subject |
|---|---|
| 1586528116311-ad8dd3c8310d | warehouse / storage floor (used as hero; NOT a sewing line) |
| 1565084888279-aca607ecce0c | stacks of finished denim |
| 1584992236310-6edddc08acff | yarn and fabric samples |
| 1567113463300-102a7eb3cb26 | hands checking folded garments |
| 1494412574643-ff11b0a5c1c3 | container port, aerial |
| 1578575437130-527eed3abbec | container ship at port |
| 1587293852726-70cdb56c2866 | warehouse aisle, high racks |
| 1523580494863-6f3031224c94 | classroom facing a screen |
| 1581091877018-dac6a371d50f | people planning at a whiteboard |
| 1475721027785-f74eccf877e2 | microphone on stage |
| 1540575467063-178a50c2df87 | conference audience |
| 1558769132-cb1aea458c5e | apparel rack, neutral garments |
| 1517836357463-d25dfeac3438 | barbell / gym floor |
| 1590874103328-eac38a683ce7 | handbag |
| 1578749556568-bc2c40e68b61 | stacked ceramic plates |

Still unsolved: a real garment sewing line / textile factory floor photo. Ask the client or use a licensed source.
