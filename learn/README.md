# learn/

Nơi đưa tài liệu cho AI học, rồi biến thành skill.

```
inbox/   Khôi bỏ tài liệu vào đây: docx, pdf, link video, ảnh chụp slide
notes/   AI tóm tắt: ý chính, ví dụ, điều áp dụng được, câu hỏi còn mở
done/    Tài liệu đã thành skill / component / style (ghi rõ thành cái gì)
```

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
| Typography, layout & spacing, màu, accessibility, UX pattern | `ui-<chủ-đề>`, tạo khi có nội dung thật đầu tiên |

## Đã học

| Tài liệu | Ngày | Thành |
|---|---|---|
| Reel Facebook về micro-interaction (10 tips motion) | 2026-12-08 | skill `ui-motion-craft` |
| [MotionSites: claude-skill + street-drop + motionsites.ai](done/2026-12-08-motionsites-street-drop.md) | 2026-12-08 | skill `cinematic-scroll-motion`, style `cinematic-video-hero`, color `vhs-cream-ink`, animation `wrap-around-drag-wall` |
| [Visual design rules (Hobday) + Practical UI (Dannaway)](done/2026-12-08-visual-design-rules.md) | 2026-12-08 | skill `ui-visual-design`, tool `tools/palette-check.py` |

> Tài liệu có bản quyền (sách, khóa học trả phí): khi repo còn public, chỉ để note tự viết, không để file gốc.
