# alert

Style: token `neutral-ink`
Loại: feedback
Tag: base · neutral · both themes
Dùng ở: chưa dùng (bài học)

Ý tưởng từ **shadcn/ui** (MIT, commit `c666d3c`, `bases/radix/ui/alert.tsx`) — viết lại: dùng viền trái 3px làm "mức độ" thay vì nền màu đặc, để alert không thành một khối màu nổi hơn cả nội dung.

## Dùng khi / không dùng khi

- Dùng: thông báo **tĩnh trong trang** — kết quả đã lưu, quy định mới, lỗi cần người dùng xử lý tại chỗ.
- Dùng `danger` cho lỗi chặn công việc; `success` cho xác nhận; `info` cho thông tin/hướng dẫn.
- Không dùng: thông báo nổi tự mất (→ toast), lỗi từng ô nhập (→ `field` error), xác nhận hành động nguy hiểm (→ dialog).
- Không dùng: nhiều alert cùng lúc trên một màn — gộp lại hoặc đặt cạnh đúng chỗ gây lỗi.

## Biến thể

| `variant` | Đường kẻ trái | Nền | `role` |
|---|---|---|---|
| `info` | `--text` | `--bg-subtle` | `status` |
| `success` | `--success` | success 8% | `status` |
| `danger` | `--danger` | danger 8% | **`alert`** (screen reader đọc ngay) |

Cấu trúc: `icon` + (`title`, `desc`) + `action` tuỳ chọn. Không có icon → tự chuyển 1 cột.

## Trạng thái đã làm

- [x] 3 biến thể
- [x] có action (nút 32px nằm dưới nội dung, cùng cột)
- [x] không icon
- [x] chữ rất dài (nội dung do dữ liệu sinh ra, 60 từ) — xuống dòng, không tràn
- [x] `role="alert"` cho danger, `status` cho còn lại

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| 375 = 375, không tràn; icon vẫn 18px, chữ xuống dòng | 768 = 768 | 1280 = 1280 |

## Accessibility

- Semantic: `role="alert"` (danger) / `role="status"` (info, success) — khác nhau vì lỗi cần đọc ngay, thông tin thì không cần ngắt.
- Không chỉ dùng màu: mỗi mức có **icon khác nhau** + **tiêu đề nói rõ** (Không lưu được / Đã gửi duyệt).
- Contrast: chữ `--text` trên nền pha 8% giữ nguyên ~17:1; `danger` #B42318 = 6.57:1; `success` #067647 = 5.69:1.
- Action là `<button>` thật → Tab tới được.

## Số đo đã đo

| Đo | Kết quả |
|---|---|
| Viền trái | **3px**, phần còn lại 1px `--border` |
| Padding | 12px 16px |
| Icon | 18px, màu = màu mức |
| Role đọc được | `['status','status','alert','alert','status']` cho 5 alert trong demo |
| 375/768/1280 | không tràn |

## Ghi chú thiết kế

Nền chỉ pha **8%** màu mức. Lý do: alert là thông tin phụ trợ, không được nổi hơn nội dung chính. Nếu pha 20%+, trên màn có nhiều alert người dùng sẽ chỉ thấy các khối màu.
