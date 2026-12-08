# vhs-cream-ink

Tag: portfolio · fashion · editorial · bold · dark (có section sáng)
Dùng ở: chưa dùng — lấy từ MotionSites "Street Drop" (xem `learn/done/`)
Nguồn: bảng màu trong spec Street Drop (MIT, `Motionsites-AI/street-drop`). Giá trị giữ nguyên như spec; phần contrast do mình đo lại.

## Màu

| Vai trò | Tỷ lệ | Tên | Hex | Dùng cho |
|---|---|---|---|---|
| Nền tối | 60% | Ground | `#0B0D10` | Nền hero video, section tối |
| Chữ trên nền tối | — | Cream | `#F7F3E6` | Toàn bộ chữ trên hero phim |
| Nền sáng | 30% | Paper | `#F7F3E6` | Wall ảnh, nền sản phẩm, section sáng |
| Màu chủ đạo | 10% | Ink | `#141515` | Chữ trên nền sáng, footer, nút |
| Chữ phụ | — | Soft | `#343533` | Đoạn văn phụ trên nền sáng |
| Chữ phụ trên tối | — | Mist | `#8E8E8E` | Nhãn, metadata (chỉ trên nền tối) |
| Viền | — | Rule | `#141515` 16% | Đường kẻ 1px |
| Nền phụ | — | Offwhite | `#FDFDFC` | Tag hover, panel trắng ngà |

Không có màu accent. Điểm nhấn lấy từ **ảnh/video** và từ tương phản sáng–tối, không từ màu.

## Contrast (đã đo bằng `tools/contrast.py`)

| Chữ | Nền | Tỷ lệ | Kết luận |
|---|---|---|---|
| Cream `#F7F3E6` | Ground `#0B0D10` | 17.53:1 | AAA |
| Cream | Paper `#F7F3E6` | 1.00:1 | Trùng màu nền, tất nhiên không dùng |
| Cream | Ink `#141515` | 16.48:1 | AAA |
| Ink `#141515` | Paper/White | 16.48:1 / 18.30:1 | AAA |
| Ink | Ground `#0B0D10` | **1.06:1** | **FAIL** → chữ trên hero tối phải là cream, không phải ink |
| Mist `#8E8E8E` | Ground | 5.94:1 | AA |
| Mist | Ink `#141515` | 5.58:1 | AA |
| Mist | White | 3.28:1 | Chỉ AA cho chữ lớn |
| Cream | White | **1.11:1** | **FAIL** → không đặt chữ cream lên nền trắng |

## Quy tắc dùng

- **Nền trang = mép của media.** Hero dùng phim nền tối thì `html,body` là `#0B0D10`; section wall dùng giấy thì `#F7F3E6`. Nhờ vậy không cần overlay và không flash trắng khi tải.
- Chữ trên media: cream, có `text-shadow` nhẹ thay vì hộp đen.
- Phân cấp bằng **độ đục** (`color: rgb(247 243 230 / 0.6)`) chứ không thêm màu mới.
- Mist chỉ dùng trên nền tối hoặc nền ink; trên nền trắng phải tăng lên `#6F6F6F` nếu là chữ nhỏ.

## Token

Xem [`tokens.css`](tokens.css).
