# feature-accordion

Style: trung tính, màu từ [`colors/neutral-ink`](../../../../colors/neutral-ink/). Màu thẻ minh hoạ lấy từ dữ liệu (`tone`).
Loại: section (giới thiệu tính năng: accordion + thẻ minh hoạ)
Tag: saas · corporate · calm · technical · both · balanced
Dùng ở: chưa dùng (bài học)

Ý tưởng từ `21stdev/dot-matrix-feature-accordion` (repo `Kedhareswer/21stdev-my-components`, **không có license**). Code ở đây **tự viết lại**. Đã bỏ lớp canvas chấm bi (khoảng 400 dòng: hạt bay, gợn sóng khi click, nghiêng thẻ theo chuột) và thay bằng một lưới chấm CSS tĩnh. Thêm nút tạm dừng, đổi nhịp chuyển. Bản gốc tra ở `learn/sources/21stdev/src/components/dot-matrix-feature-accordion/` (chỉ có trên máy).

## Ý tưởng chính

1. **Panel xám "đuổi" theo hàng đang mở bằng hàm mũ.** Mỗi frame tiến thêm `1 − e^(−dt/τ)` khoảng cách còn lại, với τ = 70ms. Khác với `transition`, cách này bám được mục tiêu **đang di chuyển**: các hàng đang co giãn thì panel vẫn đuổi kịp. Đo thật: lệch 120px còn 34px sau 127ms, 6.3px sau 214ms, về 0 sau 555ms.
2. **Snippet "ra hết rồi mới vào".** Snippet cũ mờ ra trong 140ms, rồi mới đổi nội dung và hiện snippet mới trong 240ms. Không lúc nào có 2 lớp chồng nhau, nên không bị nhoè đôi.
3. **Một vòng `rAF` cho cả tự chuyển lẫn thanh thời gian**, ghi thẳng `style.width`, không re-render React mỗi frame. Vòng này dừng đếm khi hover, khi focus bằng bàn phím, khi khối ra khỏi màn hình (IntersectionObserver), khi tab ẩn, hoặc khi người dùng bấm Tạm dừng.
4. **Mô tả mở bằng `grid-template-rows: 0fr → 1fr`** (360ms). Chữ hiện từ mờ sang rõ, trễ 90ms để khung mở ra trước rồi chữ mới tới.

## Dùng khi / không dùng khi

- Dùng: trang giới thiệu sản phẩm hoặc dịch vụ có 3–6 tính năng, mỗi tính năng có một hình minh hoạ nhỏ.
- Không dùng: nội dung mà người dùng **phải** đọc hết (điều khoản, hướng dẫn từng bước), vì tự chuyển sẽ làm mất chỗ đang đọc. Không dùng khi có trên 6 mục (dùng lưới card).

## Props (bản React)

| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `heading` | node | — | tiêu đề khối |
| `features` | `{ id, title, description, tone, snippet }[]` | bắt buộc | `tone`: màu CSS bất kỳ, nên dùng biến vai trò |
| `interval` | number (ms) | `6000` | thời gian mỗi mục |
| `autoPlay` | boolean | `true` | `false` = bắt đầu ở trạng thái tạm dừng |

Khối dựng snippet export sẵn: `FaShell`, `FaItem { badge, title, meta, value }`, `FaMeter { value }`, `FaChip`.

## Trạng thái đã làm

- [x] default: mục 0 mở, tự chuyển sau 6s
- [x] hover hàng: chọn ngay, dừng đếm. Rời chuột thì đếm lại từ đầu
- [x] focus-visible: vòng 2px trong hàng. Mũi tên lên/xuống, Home, End để chuyển
- [x] tạm dừng: nút "Tạm dừng" / "Tự chạy" (đổi nhãn, không dùng `aria-pressed`)
- [x] ra khỏi màn hình / tab ẩn: dừng đếm
- [x] loading / empty: không áp dụng (nội dung tĩnh)
- [x] tiếng Việt dài: mô tả xuống dòng tự nhiên trong hàng
- [x] dark: `data-theme="dark"` (snippet giữ nền trắng ở cả 2 theme vì nằm trên thẻ màu)

## Responsive

| 375px | 672px | 768px (vùng chứa ≥ 720px) |
|---|---|---|
| tiêu đề → thẻ 4:3 (343×268) → danh sách | 1 cột, thẻ 625×488 | 2 cột: tiêu đề + danh sách trái (≤ 352px), thẻ vuông 325×325 phải |

Ngưỡng 720px: bản đầu đặt 760px nên ở viewport 768px (vùng chứa 736px) vẫn 1 cột. Không trường hợp nào tràn ngang.

## Accessibility

- Semantic: `<section aria-labelledby>`, mỗi hàng là `<button aria-expanded aria-controls>`.
- Thẻ minh hoạ `aria-hidden`: mọi thông tin đã có trong mô tả, nên thẻ chỉ để nhìn và không thêm một điểm dừng Tab vô nghĩa (bản gốc cho thẻ là `role="button"` để bấm qua mục kế).
- **WCAG 2.2.2 (Pause, Stop, Hide):** nội dung tự đổi thì phải có cách dừng. Bản gốc chỉ dừng khi hover hoặc focus, không có nút. Bản này có nút Tạm dừng.
- Contrast: tên hàng chưa mở `--text-muted` 7.73:1, hàng đang mở `--text` 17.72:1. Chữ phụ trong snippet `#52525B` trên trắng 7.73:1.
- `prefers-reduced-motion`: **bắt đầu ở trạng thái tạm dừng**, đổi mục tức thì (không blur, không trượt), thanh tiến độ đầy ngay.

## Số liệu

| Thứ | Giá trị | Vì sao |
|---|---|---|
| Mỗi mục | 6000ms | mô tả khoảng 18 từ, tốc độ đọc 200–250 từ/phút → 4.3–5.4s. Bản gốc 1850ms: chưa đọc xong đã chuyển |
| Panel | τ = 70ms | đo từ bản gốc (frame by frame, 60fps) |
| Snippet | ra 140ms → vào 240ms | đo từ bản gốc |
| Màu thẻ | 350ms `cubic-bezier(.45,0,.55,1)` | đo từ bản gốc |
| Mô tả | khung 360ms, chữ 320ms trễ 90ms, ra 180ms | ra nhanh hơn vào |
| Thanh tiến độ trong snippet | 900ms trễ 150ms | để snippet hiện ra rồi thanh mới chạy |

## Khác bản gốc

1. **Thêm nút tạm dừng** (WCAG 2.2.2).
2. **1850ms → 6000ms.** Con số 1850 đo từ video tham khảo, hợp với video quảng cáo nhưng không hợp để đọc.
3. **Thanh thời gian chạy đủ 100%** độ rộng panel. Bản gốc chỉ chạy tới 28% rồi chuyển, nên không nhìn ra còn bao lâu.
4. **Bỏ canvas**: không vòng `rAF` vẽ hạt, không xử lý chuột, chạm, vuốt trên thẻ. Thay bằng `radial-gradient` + `mask-image`: 0 dòng JS.
5. **Reduced motion bắt đầu ở trạng thái tạm dừng.** Bản gốc vẫn tự chuyển, chỉ bỏ hiệu ứng.
6. Bản viết lại đầu tiên của mình đặt nút Tạm dừng **cạnh** tiêu đề, khiến tiêu đề bị bẻ 4 dòng trong cột 352px. Đã đưa nút xuống dòng riêng, tiêu đề còn 2 dòng.

## Kiểm chứng (2026-12-09)

| Kiểm | Kết quả |
|---|---|
| Tự chuyển (HTML, 6s) | mục 0 → 1 sau khoảng 6s |
| Hover | đứng ở mục đang trỏ suốt 6.5s, thanh về 0% |
| Tạm dừng | đứng yên 6.5s, nhãn đổi thành "Tự chạy" |
| Bàn phím | ↓ → 1, End → 3, ↓ → 0 (quay vòng), Home → 0, `aria-expanded` đúng |
| Panel | ghi từng frame: 120 → 34 (127ms) → 6.3 (214ms) → 0 (555ms). Chiều cao 60 → 140 khớp ở 638ms |
| Thanh tiến độ snippet | `186.875px` = 64% của 292px |
| 375px | thứ tự head → card → list, không tràn |
| Reduced motion | bắt đầu tạm dừng, 6.5s không đổi, đổi mục tức thì |
| React 19 StrictMode | tự chuyển, tạm dừng, hover, thanh 64%, panel khớp hàng, 0 lỗi console |
