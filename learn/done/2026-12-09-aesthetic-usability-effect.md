# Aesthetic-usability effect (NN/G)

Ngày học: 2026-12-09
Đã thành: skill **`ui-ux-psychology`** (mới); demo 3 bản + phép đo số hành động
Note đầy đủ: `learn/notes/2026-12-09-aesthetic-usability-effect/README.md`

## Nguồn

| | |
|---|---|
| Article | https://www.nngroup.com/articles/aesthetic-usability-effect/ — © NN/G, đọc để hiểu + ghi chú, **không copy** |
| Video | https://www.nngroup.com/videos/aesthetic-usability-effect/ — 2 phút, Kathryn Whitenton, 2021-10-22, YouTube `NG7MINxqVE0` |
| Cách đọc video | `yt-dlp --skip-download --write-auto-subs --sub-langs "en.*"` → `vid.en-orig.vtt` (15.5 KB) → gộp + khử lặp rolling caption |
| Không đọc | khóa học/membership trả phí của NN/G |

## Đã đọc

- Article: **hết** 8 mục.
- Video: **hết lời thoại**. Video không có demo UI, chỉ người nói → không cần frame.

## Điều video nói mà article không có (lý do phải đọc cả hai)

1. Gọi tên khác: **"aesthetic usability illusion"**.
2. Hậu quả thật: ship redesign "looked great" → **doanh số giảm, ticket hỗ trợ tăng** vì thông tin bị *"tucked out of the way because they interfered with the aesthetics"*.
3. Quy trình 3 bước: **nhu cầu thông tin/chức năng → cách trình bày hấp dẫn → so lại với bảng ưu tiên ban đầu** để chắc "nothing's gotten lost in translation".
4. Câu chốt: *"appearance is a means to an end, not the end goal itself."*

## Đã đo (không chỉ chép lời)

Demo: `demo.html` — 3 khung cùng nội dung, cùng task "điền tên + Lưu", đếm `pointerdown` (dừng khi xong). Đo bằng chuột thật qua CDP:

| Khung | Thẩm mỹ | Hành động |
|---|---|---|
| 1 · thô (Times New Roman, nút Windows 95) | thấp | **2** |
| 2 · thiết kế (field 36px + button md thật) | cao | **2** |
| 3 · đẹp nhưng giấu nút Lưu trong "Tuỳ chọn nâng cao" | cao | **3** |

→ **Thẩm mỹ không đổi chi phí tương tác** (2 = 2). Chỉ **thứ tự thông tin** đổi (2 → 3). Đó chính là cơ chế gây ra thảm hoạ "đẹp mà mất chức năng" trong video.

Không tràn: 375 / 768 / 1280 (`scrollWidth == clientWidth`).

## Không kiểm chứng được

- Bản thân hiệu ứng là **tâm lý** — không có cách nào đo "người dùng thấy dễ dùng hơn bao nhiêu" bằng code. Muốn kiểm phải làm usability test thật (≥ 5 người, đo task success + thời gian + thang điểm perceived ease), chưa làm.
- Con số effect size: article không đưa; bài gốc CHI '95 chưa có bản đọc được.
