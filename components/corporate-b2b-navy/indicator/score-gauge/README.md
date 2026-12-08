# score-gauge

Style: [`styles/corporate-b2b-navy`](../../../../styles/corporate-b2b-navy/)
Loại: indicator (chỉ số dạng vòng cung)
Tag: b2b · trust · technical · light
Dùng ở: chưa dùng — ứng viên cho điểm chất lượng công thức / tiến độ ở Green Bowl

Nguồn ý tưởng: `Kedhareswer/platform-prompt-alchemy-lab` → `src/components/ui/gauge.tsx` (MIT, commit `c97e771`) và `PromptQualityIndicator.tsx`. **Viết lại** bằng HTML/CSS thuần, không phụ thuộc Tailwind/shadcn; sửa 3 lỗi của bản gốc (ghi ở mục cuối).

## Dùng khi / không dùng khi

- Dùng: một chỉ số 0–10 (hoặc 0–100) đơn lẻ, cần đọc nhanh. Tối đa 3–4 vòng cạnh nhau.
- Dùng: khi cần so sánh mức (tốt / cần chú ý / kém) chứ không so sánh chính xác từng phần trăm.
- Không dùng: so sánh nhiều mục theo thời gian (dùng cột/đường), hoặc khi cần đọc chính xác cao (dùng số + thanh ngang). Vòng cung khó đọc hơn thanh ngang khi chênh lệch nhỏ.
- Không dùng: nhiều hơn 6 vòng trong một màn — mắt không so được các góc cung.

## Biến thể (bản HTML)

| Biến | Giá trị | Ghi chú |
|---|---|---|
| `--v` | 0–10 | JS đọc và chuyển thành `stroke-dashoffset` |
| `.is-good` | `--color-lime-deep` 5.44:1 | mức ≥ 8 |
| `.is-warn` | `--color-warning` 5.25:1 | mức 5–7.9 |
| `.is-bad` | `--color-danger` 6.54:1 | mức < 5 |
| `.is-flat` | `--color-navy` 16.03:1 | không có ngưỡng, chỉ hiển thị |
| `--gauge-size` | `112px` | 96 / 112 / 144 |
| `--gauge-stroke` | `8` | **đơn vị viewBox**, không phải px (đừng dùng cho `border`) |

## Props (bản React)

| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `value` | number | — | 0–10 |
| `max` | number | 10 | |
| `label` | string | — | tên chỉ số, cũng dùng cho `aria-label` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 96 / 112 / 144px |
| `tone` | `'auto' \| 'good' \| 'warn' \| 'bad' \| 'flat'` | `'auto'` | `auto` suy ra từ ngưỡng 8 / 5 |
| `note` | string | — | dòng dưới vòng |
| `tip` | string | — | chỉ nên truyền khi điểm dưới ngưỡng (progressive disclosure) |
| `state` | `'ready' \| 'loading' \| 'empty'` | `'ready'` | |

## Trạng thái đã làm

- [x] default (3 mức + mức trung tính)
- [x] hover — card không đổi (gauge không phải nút; hover chỉ khi card bấm được)
- [x] focus-visible — `.metric:focus-within` outline 2px lime-deep, offset 3px
- [x] active — không áp dụng (không tương tác)
- [x] disabled — dùng `opacity: .55` + `aria-disabled="true"`, không dùng `disabled` vì phần tử không phải control
- [x] loading — vòng xoay + `aria-busy="true"` + `role="status"` "Đang chấm điểm…"
- [x] empty — vòng nét đứt + "—"
- [x] nội dung dài — tên dài xuống dòng, 10/10 không tràn vòng

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| 1 card/hàng, `width: min(200px, 100%)`, không tràn ngang (`scrollWidth == innerWidth`) | 3 card/hàng | 5 card/hàng, cả hàng cao 366px |

## Accessibility

- Semantic: `role="img"` trên `.gauge` + `aria-label="Rõ ràng: 9 trên 10"`; toàn bộ SVG và số bên trong `aria-hidden="true"` → screen reader đọc **một lần**, không đọc trùng.
- Không dựa vào màu: mỗi mức đều có **số ở giữa** + dòng ghi chú nghĩa. Người mù màu vẫn đọc được 3/10.
- Contrast: vạch là *graphical object* → cần ≥ 3:1 với nền. Lime `#30D848` chỉ đạt **1.90:1** trên trắng nên **không dùng**; đã thay bằng Lime Deep / Warning / Danger (5.25–6.54:1).
- `prefers-reduced-motion`: bỏ transition 700ms và vòng xoay; giá trị cuối hiện ngay.
- Bàn phím: card không tương tác nên không nằm trong tab order; nếu bọc trong nút/link thì dùng `:focus-within`.

## Số liệu đã đo (browser, 2026-12-08)

| Kiểm | Kết quả |
|---|---|
| Công thức | `r = 50 − 8/2 = 46`; `C = 2πr = 289.0265` |
| 9/10 | offset `−28.903` → vẽ 324° tính từ 12 giờ, cùng chiều kim đồng hồ |
| 6/10 | `−115.611` → 216° |
| 3/10 | `−202.319` → 108° |
| 10/10 | `0` → vạch khép kín, không tràn |
| 375px | không overflow ngang, card rộng 200px |

## Lỗi của bản gốc đã sửa

1. **Bắt đầu từ 3 giờ, chạy ngược chiều.** Bản gốc xoay `-90deg` nhưng dùng `strokeDashoffset` dương → cung vẽ ngược chiều kim đồng hồ, gap nằm chỗ không ai đoán. Sửa: `rotate(-90deg)` + offset **âm** → bắt đầu 12 giờ, chạy cùng chiều.
2. **`aria-label` đặt trên SVG, số ở overlay riêng** → screen reader có thể đọc cả hai. Sửa: `role="img"` + label ở wrapper, phần visual `aria-hidden`.
3. **Dùng `💡` emoji làm icon** trong panel gợi ý. Sửa: bỏ emoji, dùng chữ + nền `--bg-subtle`.
4. **`border: var(--gauge-stroke)`** (số 8 không đơn vị) không render skeleton — đã tách `8px` riêng.
