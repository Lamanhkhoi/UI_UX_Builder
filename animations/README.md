# animations/

Ý tưởng animation kèm **tên gọi chuẩn**, để lần sau mô tả được ("làm cho mình cái *staggered fade-up*") thay vì "cái hiệu ứng chữ bay lên từ từ hôm trước".

Phiếu mẫu: [`_TEMPLATE.md`](_TEMPLATE.md). Mỗi mục nên có `demo.html` mở trực tiếp bằng trình duyệt được.

## Mục lục

| Tên chuẩn | Gọi khác | Dùng khi | Thời lượng | Demo |
|---|---|---|---|---|
| [fade-up-reveal](fade-up-reveal/) | scroll reveal, fade-in-up | Nội dung xuất hiện khi cuộn tới | 600ms (section) | [demo](fade-up-reveal/demo.html) |
| [count-up](count-up/) | number ticker, odometer | Số liệu chạy từ 0 tới giá trị khi vào màn hình | 1.4s | [demo](count-up/demo.html) |
| [wrap-around-drag-wall](wrap-around-drag-wall/) | infinite drag grid, draggable archive wall | Wall ảnh kéo được, không có điểm dừng, có quán tính | spring 90/18 | [demo](wrap-around-drag-wall/demo.html) |

## Từ điển nhanh (chưa có phiếu)

| Tên | Mô tả một dòng |
|---|---|
| Stagger | Nhiều phần tử lần lượt xuất hiện, mỗi cái trễ 40–80ms |
| Underline slide | Gạch chân trượt sang mục menu được chọn |
| Magnetic button | Nút hơi bị hút theo con trỏ khi rê gần |
| Skeleton shimmer | Khối xám có vệt sáng chạy qua khi đang tải |
| Marquee | Dải logo/chữ chạy ngang liên tục |
| Parallax | Lớp nền cuộn chậm hơn lớp trước |
| Shared element / layout transition | Một phần tử "bay" từ vị trí cũ sang vị trí mới khi đổi trạng thái |
| Page transition | Hiệu ứng khi chuyển giữa các trang |

## Quy tắc chung

- UI phản hồi (hover, mở menu): 150–250ms. Nội dung xuất hiện: 400–600ms.
- Easing mặc định: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out mạnh, dừng êm).
- Luôn có nhánh `prefers-reduced-motion: reduce`: hiện ngay, không di chuyển.
- Chỉ animate `transform` và `opacity`. Animate `top`, `height` hay `width` sẽ gây giật.
