# <Chủ đề>

Nguồn: <link hoặc đường dẫn file> · Tác giả: <...> · Loại: <video | doc | web | reel | slide>
Ngày học: <YYYY-MM-DD> · Bản quyền: <của Khôi | license mở | có bản quyền → chỉ lưu note>
Đọc hết chưa: <hết | thiếu phần ... vì ...>

## Ý chính (tối đa 7)

1. <ý> — <trang / mm:ss>

## Ví dụ cụ thể (có số liệu)

## Áp dụng được vào đâu

| Ý | Dự án / thư mục |
|---|---|

## Kiểm chứng

| Ý | Cách kiểm | Kết quả |
|---|---|---|
| | contrast.py / demo.html / thử font | đúng · sai · chưa kiểm chứng |

## Code

| File | Ý số | Mô tả | Nguồn code |
|---|---|---|---|
| [demo.html](demo.html) | 1, 2 | | tự dựng lại từ mm:ss · hoặc copy từ <repo> (license MIT, commit <hash>) |
| Component.jsx (nếu cần) | | | |

Nguồn **không có license** → không copy, chỉ ghi `ý tưởng từ <nguồn>/<slug>, tự viết lại`.

Ảnh chụp: `preview.png` (1280px, < 300 KB)

## Số đo (đo thật, không đoán)

| Đo cái gì | Cách đo | Kết quả |
|---|---|---|
| Bề rộng component | `getBoundingClientRect()` trong browser | <px> → breakpoint đặt tại <px> |
| 375 / 768 / 1280px | `scrollWidth` vs `innerWidth` | <không tràn / tràn ở …> |
| Contrast chữ / viền control | `tools/contrast.py` | <tỷ lệ> (chữ ≥ 4.5:1, viền ≥ 3:1) |
| Component.jsx | `node tools/react-check/build.mjs entries/<tên>.jsx` | `window.__errs = []` |
| Bàn phím / hover | Tab + `Input.dispatchMouseEvent` (CDP) | <đạt / lỗi …> |
| Motion | đọc `transition-duration` | <ms> (UI 150–250ms) |

Dữ liệu mẫu: email `@example.com`, không dùng email/tên thật (privacy scan của export bắt email thật).

## Câu hỏi còn mở

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| | skill · artifact · hindsight · bỏ | <tên skill / đường dẫn> |
