# neutral-ink

Tag: neutral · technical · both
Dùng ở: các component thư viện trong `components/neutral/` (chưa dùng cho dự án nào)
Nguồn: tự làm, thang xám theo kiểu Tailwind zinc. Hex chọn lại và đo contrast bằng `tools/contrast.py`.

Bộ token **trung tính** cho component học/thư viện. Component chỉ đọc biến vai trò, nên khi đem sang dự án thật chỉ cần viết một file token khác có cùng tên vai trò (ví dụ `--accent` = màu brand). Không phải sửa CSS của component.

## Màu (light)

| Vai trò | Tỷ lệ | Biến | Hex | Dùng cho |
|---|---|---|---|---|
| Nền chính | 60% | `--bg` | `#FFFFFF` | nền trang, card |
| Nền phụ | 30% | `--bg-subtle` | `#F4F4F5` | panel, ô nhập, hover |
| Điểm nhấn | 10% | `--accent` / `--bg-inverse` | `#18181B` | nút chính, pill, mục đang chọn |
| Chữ phụ | — | `--text-muted` | `#52525B` | mô tả, label |
| Viền control | — | `--border-strong` | `#71717A` | viền input, checkbox |
| Đường kẻ | — | `--border` | `#E4E4E7` | divider trang trí |
| Lỗi / thành công | — | `--danger` / `--success` | `#B42318` / `#067647` | thông báo form |

Dark: cùng tên biến, đặt trong `[data-theme="dark"]` (xem `tokens.css`).

## Contrast (đo 2026-12-09)

| Chữ | Nền | Tỷ lệ | Kết luận |
|---|---|---|---|
| `#18181B` | `#FFFFFF` | 17.72:1 | AAA |
| `#52525B` | `#FFFFFF` | 7.73:1 | AAA |
| `#52525B` | `#F4F4F5` | 7.03:1 | AAA |
| `#71717A` | `#FFFFFF` | 4.83:1 | AA (viền control ≥ 3:1) |
| `#B42318` | `#FFFFFF` | 6.57:1 | AA |
| `#067647` | `#FFFFFF` | 5.69:1 | AA |
| `#E4E4E7` | `#FFFFFF` | 1.27:1 | **không dùng cho chữ hay viền control** |
| `#FAFAFA` | `#0F0F11` | 18.34:1 | AAA (dark) |
| `#A1A1AA` | `#0F0F11` | 7.47:1 | AAA (dark) |
| `#A1A1AA` | `#1C1C1F` | 6.63:1 | AA (dark) |
| `#71717A` | `#0F0F11` | 3.96:1 | đủ 3:1 cho viền control (dark) |
| `#F97066` | `#0F0F11` | 6.87:1 | AA (dark) |
| `#47CD89` | `#0F0F11` | 9.45:1 | AAA (dark) |
| `#18181B` | `#FAFAFA` | 16.97:1 | AAA (chữ trên nút dark) |

## Quy tắc dùng

- Nên: viền ô nhập dùng `--border-strong`. WCAG 1.4.11 yêu cầu viền của control đạt ≥ 3:1 so với nền.
- Nên: `--border` chỉ dùng cho đường kẻ trang trí. Thiếu nó người dùng vẫn hiểu được giao diện.
- Không nên: dùng `--text-muted` cho chữ dưới 12px trên `--bg-subtle` ở dark (6.63:1 vẫn đạt, nhưng chữ nhỏ cộng nền xám sẽ khó đọc).

## Token

Xem `tokens.css` cùng thư mục.
