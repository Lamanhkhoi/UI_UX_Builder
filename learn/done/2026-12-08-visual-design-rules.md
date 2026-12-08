# Visual design rules (Hobday) + Practical UI (Dannaway)

Ngày học: 2026-12-08
Đã thành: skill `ui-visual-design`; tool `tools/palette-check.py`; note `learn/notes/2026-12-08-visual-design-rules.md`

## Nguồn

| | |
|---|---|
| Sách (preview) | `practical-ui-preview.pdf` — Adham Dannaway, *Practical UI*, free preview 3/100+ guideline (721 dòng text, đã đọc hết) |
| Rules | https://anthonyhobday.com/sideprojects/saferules/ — 28 rules |
| Hub tác giả | https://anthonyhobday.com/ — dẫn tới `/sideprojects/visualtechniques/` (211 technique), `/sideprojects/visualconcepts/` (210 concept), `/blog/20260411` (Notes on visual design) |

## Bản quyền

- *Practical UI* là **sách trả phí**: chỉ lưu note tự viết + link, không copy text/hình vào repo.
- Saferules / visualtechniques / visualconcepts là trang công khai của tác giả: trích rule + link, không mirror toàn bộ.
- PDF nằm trong thư mục attachments của Hermes (local), không commit.

## Đã lấy gì

| Thành phần | Nội dung | Nơi lưu |
|---|---|---|
| 28 rules visual | màu/neutral, contrast, grid, spacing, depth, corner, type | skill `ui-visual-design` |
| 4 cách grouping | container > proximity > similarity > continuity | skill, mục Layout |
| Interaction cost | 48×48pt, Hick, ví dụ 3 click + scroll → 2 click | skill, mục Interaction cost |
| Classical vs expressive | 2 loại cái đẹp + khi nào dùng | skill, bảng cuối |
| Đo HSB | brightness/saturation + contrast | `tools/palette-check.py` |

## Kiểm chứng đã làm

- `palette-check.py` chạy trên `vhs-cream-ink` và `navy-lime-white`: Δbrightness container/nền **1.9%** (limit 12) và **3.1%** (limit 7) → đạt.
- Phát hiện phản ví dụ: `#0B0D10` có saturation **31.2%** nhưng vẫn đọc là đen (B 6.3%); `#F7F3E6` 6.9% vượt ngưỡng 5% → rule 5% chỉ đúng cho neutral tầm trung.
- Chưa kiểm chứng được: shadow blur = 2× offset (quy ước thẩm mỹ).

## Không giữ

- Toàn bộ nội dung sách (bản quyền), và 211+210 trang technique/concept (chỉ để link, mở khi cần).
