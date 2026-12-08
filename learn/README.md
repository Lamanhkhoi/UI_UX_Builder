# learn/

Nơi đưa tài liệu cho AI học, rồi biến thành skill.

```
inbox/    Khôi bỏ tài liệu vào đây: docx, pdf, link video, ảnh chụp slide
notes/    mỗi nguồn 1 thư mục: README.md (ghi chú) + demo.html chạy được (+ Component.jsx)
done/     Tài liệu đã thành skill / component / style (ghi rõ thành cái gì)
sources/  (gitignored) repo code của nguồn, clone về chỉ để đọc
```

## Code đi kèm mỗi bài học

- Ý nào viết được thành code (motion, layout, component, cách dùng màu) thì note **phải có `demo.html` chạy được**: mở bằng double-click, không cần build, có comment tiếng Việt giải thích các con số.
- Nguồn có sẵn code (GitHub, CodePen): clone vào `sources/` để đọc. Chỉ copy vào note nếu license cho phép (MIT, Apache, BSD, ISC) và phải ghi nguồn + commit hash. Không có license thì chỉ đọc, **tự viết lại**, ghi `ý tưởng từ <nguồn>/<slug>, tự viết lại`. Kho lớn nằm sẵn trên máy (vài trăm MB) thì link junction vào `sources/<tên>`, không copy.
- Nguồn không có code (video, reel, bài viết): AI tự dựng lại từ những gì thấy trong nguồn, ghi rõ "tự dựng lại, không phải code gốc".
- Demo dùng lại được thì copy sang `animations/` hoặc `components/`.

## Component dùng lại được

`components/<style>/<loại>/<tên>/` gồm **5 file**: `demo.html` + `Component.jsx` + `styles.css` (một file CSS dùng chung cho cả hai) + `README.md` + `preview.png` (< 300 KB).

- Bài học chưa gắn khách → style `neutral`, màu **chỉ** qua biến vai trò của `colors/neutral-ink/tokens.css` (có light + `[data-theme=dark]`), không hard-code hex.
- README ghi `Dùng ở: chưa dùng (bài học)`.
- Bỏ trang trí nặng (GSAP, canvas, three.js, nhân vật) nếu không rút ra được nguyên tắc gì.
- Nhiều component từ một nguồn → **chia đợt ~4 cái**, đưa Khôi xem demo hết đợt rồi mới làm tiếp.
- Kiểm bằng tool: `node tools/react-check/build.mjs entries/<tên>.jsx` (React 19 StrictMode, `window.__errs` phải `[]`); hover test bằng chuột thật qua CDP `Input.dispatchMouseEvent`; gõ `<img src=x onerror=…>` vào input phải không chạy.

## Quy trình

Quy trình đầy đủ nằm trong skill [`ui-ux-learning-intake`](../skills/ui-ux-learning-intake/SKILL.md). Rule để dán vào session khác: [`SESSION_RULE.md`](SESSION_RULE.md).

1. Bỏ file vào `inbox/`, đặt tên `YYYY-MM-DD-<chủ-đề>.<đuôi>`. Video, reel hay link thì tạo file `.md` chứa link (không commit file video).
2. Nhờ AI: "học `learn/inbox/<file>`". AI đọc hết nguồn và ghi `notes/<cùng-tên>.md` theo [`_TEMPLATE.md`](_TEMPLATE.md).
3. AI kiểm chứng những gì kiểm được (contrast, font, demo chạy thật). Phần không kiểm được ghi "chưa kiểm chứng".
4. Mỗi ý giữ lại được lưu vào **3 nơi**:
   - cách làm / rule → **Hermes skill** theo chủ đề, rồi export sang `skills/`
   - màu, font, hiệu ứng, phong cách, component → `colors/` `fonts/` `animations/` `styles/` `components/`
   - sự thật ngắn → **Hindsight** (bộ nhớ dài hạn, tag `ui-ux`)
5. Chuyển file từ `inbox/` sang `done/`, thêm dòng vào bảng dưới, commit local.

## Skill theo chủ đề

Không tạo mỗi video một skill. Kiến thức được gộp vào skill theo chủ đề:

| Chủ đề | Skill |
|---|---|
| Micro-interaction, transition | `ui-motion-craft` |
| Motion theo scroll, drag | `cinematic-scroll-motion` |
| Form, validation, tiếng Việt | `ui-forms` |
| Màu, layout, typography, visual rules | `ui-visual-design` |
| Picker, filter, score panel | `ui-selection-and-scores` |
| Bỏ "AI slop", audit + 9 pass | `ui-anti-slop` |
| Kho tham khảo component | `design-reference-corpus` |

Nguyên tắc: **patch skill theo chủ đề có sẵn trước**; chỉ tạo `ui-<chủ-đề>` mới khi không có skill nào hợp. Không tạo mỗi nguồn một skill.

## Đã học

| Tài liệu | Ngày | Thành |
|---|---|---|
| Reel Facebook về micro-interaction (10 tips motion) | 2026-12-08 | skill `ui-motion-craft` |
| [MotionSites: claude-skill + street-drop + motionsites.ai](done/2026-12-08-motionsites-street-drop.md) | 2026-12-08 | skill `cinematic-scroll-motion`, style `cinematic-video-hero`, color `vhs-cream-ink`, animation `wrap-around-drag-wall` |
| [Visual design rules (Hobday) + Practical UI (Dannaway)](done/2026-12-08-visual-design-rules.md) | 2026-12-08 | skill `ui-visual-design`, tool `tools/palette-check.py` |
| [UI patterns từ Github Kedhareswer](done/2026-12-08-kedhar-ui-patterns.md) | 2026-12-08 | skill `ui-selection-and-scores`, component `score-gauge` + `option-grid` |
| [unslop (Damir Sokolovsky, CC BY 4.0)](done/2026-12-08-anti-slop.md) | 2026-12-08 | skill `ui-anti-slop`, demo before/after `learn/notes/2026-12-08-anti-slop/` |
| [21stdev đợt 1: navbar, menu, accordion, form (không license → tự viết lại)](done/2026-12-09-21stdev-batch-1.md) | 2026-12-09 | 4 component `components/neutral/`, token `neutral-ink`, tool `react-check`, skill `ui-forms` + cập nhật `ui-motion-craft` |
| [shadcn/ui: kiến trúc component library (MIT)](done/2026-12-09-shadcn-ui.md) | 2026-12-09 | skill `ui-component-library`; đợt 2: `button`, `badge`, `alert`, `field` |
| [NN/G: aesthetic-usability effect (article + video)](done/2026-12-09-aesthetic-usability-effect.md) | 2026-12-09 | skill `ui-ux-psychology`; demo 3 bản đo số hành động (2/2/3) |
| [NN/G: UX foundations — 10 heuristics, research methods, mapping (11 bài)](done/2026-12-09-ux-foundations.md) | 2026-12-09 | skill `ux-heuristics` + `ux-research`; công cụ chấm 10 heuristic (xuất markdown) |

> Tài liệu có bản quyền (sách, khóa học trả phí): khi repo còn public, chỉ để note tự viết, không để file gốc.
