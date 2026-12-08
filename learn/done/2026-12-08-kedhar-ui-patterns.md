# UI patterns từ Github Kedhareswer

Ngày học: 2026-12-08
Đã thành: skill `ui-selection-and-scores`; component `score-gauge` + `option-grid`; màu trạng thái cho `navy-lime-white`; note `learn/notes/2026-12-08-kedhar-ui-patterns.md`

## Nguồn (repo public của github.com/Kedhareswer — 188 repo, lọc theo có UI + license rõ)

| Repo | License | Commit | Đã đọc | Dùng làm gì |
|---|---|---|---|---|
| `platform-prompt-alchemy-lab` | MIT | `c97e771` | `gauge.tsx`, `PromptQualityIndicator.tsx`, `DomainSelector.tsx`, `EmotionalToneSelector.tsx` | ý tưởng gauge + panel điểm + **phản ví dụ** dropdown 8/24 mục |
| `interactive-periodic-table` | MIT | `03cfad3` | `element-card.tsx`, `periodic-table.tsx` | lưới dị dạng bằng ma trận + lọc + empty state |
| `QuantumPDF_ChatApp_VectorDB` | GPL-3.0 | `60d250b` | chưa (237MB) | để sau |
| `Audrio_GSAP` | **không có** | `dbc0c19` | `useGSAPAnimations.ts` | chỉ đọc ý tưởng vật thể xuyên section |
| `My_Portfolio_Designs` | **không có** | `e2540b8` | chưa | để sau |

Bản clone nằm ở `learn/sources/` (đã gitignore, không commit).

## Đã lấy gì

| Thành phần | Nội dung | Nơi lưu |
|---|---|---|
| Chọn 1 trong N | ngưỡng theo số lượng, radio card grid không cần JS, filter + count + empty | skill mục 1–4 |
| Score ring | công thức `r`/`C`, offset âm, 3:1 cho đồ hoạ, aria đọc 1 lần | skill mục 5 + `components/.../score-gauge/` |
| Màu trạng thái | danger 6.54:1, warning 5.25:1 | `colors/navy-lime-white/` |
| Lưới ma trận | mảng hàng, `0` = trống; sửa lỗi `min-w-[1000px]` | skill mục 7 |
| GSAP xuyên section | chained ScrollTrigger + matchMedia; pitfalls vh cứng | skill mục 8 |

## Đã build và chạy thật

- `components/corporate-b2b-navy/indicator/score-gauge/demo.html` + `Component.jsx` — đo offset 4 gauge khớp công thức, sửa lỗi skeleton `border: 8` (số không đơn vị), sửa chiều vẽ cung.
- `components/corporate-b2b-navy/form/option-grid/demo.html` — 8 mood + 20 danh mục có tìm kiếm; đo 8/8 thấy cùng lúc, 375px không tràn; sửa lỗi title/desc nằm cùng dòng.

## Không giữ

- Code của `Audrio_GSAP` và `My_Portfolio_Designs` (không license) — chỉ ghi ý tưởng.
- `QuantumPDF` (GPL-3.0): không copy vào dự án license khác; chưa đọc.
