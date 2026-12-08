# UI patterns từ Github Kedhareswer

Nguồn: 5 repo public trong 188 repo của `github.com/Kedhareswer` — `platform-prompt-alchemy-lab` (MIT, `c97e771`), `interactive-periodic-table` (MIT, `03cfad3`), `QuantumPDF_ChatApp_VectorDB` (GPL-3.0, `60d250b`), `My_Portfolio_Designs` (không license, `e2540b8`), `Audrio_GSAP` (không license, `dbc0c19`)
Loại: code repo (React/Next/Vite + shadcn, một bản HTML/CSS thuần)
Ngày học: 2026-12-08 · Bản quyền: 2 repo MIT (được copy kèm credit), GPL-3.0 (chỉ đọc, không copy vào dự án khác license), 2 repo không license → **chỉ đọc, tự viết lại**
Đọc hết chưa: đọc **toàn văn** 6 file quyết định (`gauge.tsx` 129 dòng, `PromptQualityIndicator.tsx` 226, `DomainSelector.tsx` 124, `EmotionalToneSelector.tsx` 240, `element-card.tsx` 101, `periodic-table.tsx` 391, `useGSAPAnimations.ts` 170). Chưa đọc: `element-comparison.tsx` (604 dòng), `periodic-trends.tsx` (258), toàn bộ `QuantumPDF` (237MB, 61 repo khác) — **chưa kiểm chứng** phần đó.

## Ý chính (tối đa 7)

1. **Chọn 1 trong N phải theo số lượng, không theo thói quen.** 6–12 lựa chọn có mô tả → card grid radio; 13–30 → grid + tìm kiếm; 30+ → combobox. Repo này dùng `Select` cho cả 8 và 24 lựa chọn (`DomainSelector.tsx:94`, `EmotionalToneSelector.tsx:145`) → mô tả bị cắt, người dùng phải mở/đóng.
2. **Số liệu đo được:** `<select>` đóng hiện **1/8** lựa chọn trong 44px; grid thẻ hiện **8/8** trong 326px → đánh đổi +282px chiều cao. Chỉ đáng khi lựa chọn quan trọng.
3. **Gauge donut:** `r = 50 − stroke/2 = 46`, `C = 2πr = 289.0265`; muốn bắt đầu 12 giờ và chạy cùng chiều kim đồng hồ thì `rotate(-90deg)` + `strokeDashoffset` **âm** (`gauge.tsx:66-69` dùng công thức đúng nhưng không xoay → cung vẽ ngược chiều).
4. **Đồ hoạ cần 3:1, không phải 4.5:1.** Lime `#30D848` trên trắng = **1.90:1** → không dùng làm vạch gauge. Đã thêm `--color-danger #B3261E` (6.54:1), `--color-warning #A8560B` (5.25:1) vào palette `navy-lime-white`.
5. **Progressive disclosure cho panel điểm:** 1 điểm tổng + 3 điểm con + gợi ý **chỉ hiện khi dưới ngưỡng** (`PromptQualityIndicator.tsx:183` đúng ý tưởng, nhưng dùng emoji 💡 làm icon).
6. **Lưới dị dạng nên mã hoá thành ma trận số** (`periodic-table.tsx:293-314`): 10 hàng × 18 cột, `0` = ô trống. Nhưng bản gốc dùng `w-14` cố định + `min-w-[1000px]` + `overflow-x-auto` → mobile phải cuộn ngang; nên dùng CSS Grid + `aspect-ratio`.
7. **Vật thể xuyên section (GSAP):** 5 ScrollTrigger `scrub` liên tiếp trên cùng một `<img>` (`useGSAPAnimations.ts:19-87`), `gsap.matchMedia('(min-width: 991px)')` là đúng — nhưng `y: '85vh'/'218vh'/'344vh'…` hard-code, không có nhánh `prefers-reduced-motion`, và `SplitText` là plugin trả phí.

## Ví dụ cụ thể (có số liệu)

| Hiện tượng | Số đo / vị trí |
|---|---|
| Dropdown đóng vs grid | 1/8 lựa chọn trong 44px ↔ 8/8 trong 326px |
| Gauge 9/10 | `offset = −CIRC × 0.1 = −28.903` (đo bằng browser) |
| Gauge 6/10, 3/10 | `−115.611`, `−202.319` |
| Lime trên trắng | 1.90:1 → fail cả mức 3:1 cho graphical object |
| Danger/warning mới | 6.54:1 / 5.25:1 → AA |
| Lưới nguyên tố | 10 hàng × 18 cột, `min-w-[1000px]` → cuộn ngang ở 375px |
| GSAP travel | `y` từ `85vh` → `419vh` cộng dồn qua 5 trigger |

## Áp dụng được vào đâu

| Ý | Dự án / thư mục |
|---|---|
| Card grid radio | `components/corporate-b2b-navy/form/option-grid/` (đã làm) — form đăng công thức Green Bowl |
| Gauge điểm | `components/corporate-b2b-navy/indicator/score-gauge/` (đã làm) — điểm chất lượng công thức, tiến độ |
| Màu trạng thái | `colors/navy-lime-white/tokens.css` (đã thêm danger/warning) |
| Lưới ma trận | chưa làm component — dùng lại khi cần lịch/bản đồ ghế |
| GSAP xuyên section | `cinematic-scroll-motion` skill, mục 8 |

## Kiểm chứng

| Ý | Cách kiểm | Kết quả |
|---|---|---|
| Gauge 9/10 = −28.903 | browser: đọc `style.strokeDashoffset` của 4 gauge | đúng, khớp công thức |
| Lime không đủ tương phản đồ hoạ | `tools/contrast.py #30D848 #FFFFFF` | 1.90:1 → fail (3:1) |
| Danger/warning đạt AA | `tools/contrast.py` | 6.54:1 / 5.25:1 → đạt |
| Grid không tràn ở 375px | browser 375px: `scrollWidth == innerWidth` | đúng, không tràn |
| Card grid thấy 8/8 | đo `getBoundingClientRect` các title | 8/8, cao 326px |
| Bàn phím chọn radio | focus input đầu rồi ArrowRight | mũi tên chuyển lựa chọn (hành vi gốc radio) |
| Lỗi title/desc cùng dòng | chụp ảnh demo lần 1 | có lỗi thật → sửa `display:block` |
| Lưới ma trận / GSAP / QuantumPDF | chỉ đọc code, không chạy | **chưa kiểm chứng** |

## Câu hỏi còn mở

- `element-comparison.tsx` (604 dòng) có pattern so sánh 2 đối tượng — chưa đọc, có thể hữu ích cho "so sánh 2 công thức" ở Green Bowl.
- `QuantumPDF` 237MB (Next 15 + RAG) — chưa khảo sát; license GPL-3.0 nên không copy được vào dự án khác license.
- 2 repo không license (`Audrio_GSAP`, `My_Portfolio_Designs`): chỉ học ý tưởng. Có nên viết lại bản GSAP xuyên section bằng CSS `scroll-driven animations` để khỏi phụ thuộc plugin trả phí?

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| Chọn theo số lượng + card grid radio | skill | `ui-selection-and-scores` mục 1–4 |
| Gauge + contrast đồ hoạ | skill + component | `ui-selection-and-scores` mục 5; `components/.../score-gauge/` |
| Màu trạng thái | artifact | `colors/navy-lime-white/{tokens.css,README.md}` |
| Lưới ma trận | skill (chưa làm component) | `ui-selection-and-scores` mục 7 |
| GSAP xuyên section | skill | mục 8 + `cinematic-scroll-motion` |
| Code QuantumPDF / Audrio / portfolio | bỏ (license) | chỉ đọc, ghi nguồn |
