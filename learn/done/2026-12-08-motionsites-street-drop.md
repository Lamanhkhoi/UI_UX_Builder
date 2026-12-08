# MotionSites (claude-skill + street-drop + motionsites.ai)

Ngày học: 2026-12-08
Đã thành: skill `cinematic-scroll-motion`; style `cinematic-video-hero`; color `vhs-cream-ink`; animation `wrap-around-drag-wall`; note `learn/notes/2026-12-08-motionsites-street-drop.md`

## Nguồn

| | |
|---|---|
| Skill repo | https://github.com/Motionsites-AI/claude-skill (2.9k★, cập nhật 26/10/2026) |
| Spec repo | https://github.com/Motionsites-AI/street-drop (spec 1 trang, 255 dòng, đầy đủ số) |
| Catalog | https://motionsites.ai/ (~500 design; bản free dùng được) |

## License (quan trọng khi repo còn public)

- `claude-skill`: **instructions, references, scripts = MIT**. Riêng `examples/` và `media/` (ảnh contact sheet, ảnh design mẫu) **© MotionSites** — được dùng để dựng site, **không được phát hành lại như một bộ sưu tập**. → Không commit hai thư mục đó vào repo public; chúng nằm trong Hermes profile (local).
- `street-drop`: **MIT toàn bộ**, kể cả `PROMPT.md` → số liệu kỹ thuật được trích vào skill/README.
- Video/ảnh trong demo của họ: chỉ dùng cho demo, thay bằng media của mình khi lên thật.

## Đã lấy gì

| Thành phần | Nội dung | Nơi lưu |
|---|---|---|
| Taste rules có số | type scale, tracking, spacing, màu, motion, copy, 9 lỗi cần chống | skill `motionsites-web-builder/references/craft.md` (MIT) |
| 58 công thức | video scrub, liquid glass, depth carousel, 3D… | skill, thư mục `references/techniques/` (MIT) |
| Spec street-drop | artboard `u`, spring, scrub theo frame, drag wall, fly-open, CRT | skill `cinematic-scroll-motion` |
| Checklist QA | blocking + 10 tiêu chí 1–10, vòng sửa 1 lần | skill `motionsites-web-builder/references/review.md` |

## Không giữ

- 16 example prompt + media shelf: © MotionSites, chỉ dùng nội bộ.
- Catalog trả phí: cần tài khoản, không copy được.
