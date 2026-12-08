# navy-lime-white

Tag: b2b · corporate · trust · technical · light (có section tối)
Dùng ở: projects/phtso, portfolio học thuật Prisca Vo
Nguồn: palette do khách cung cấp (người làm design gợi ý). Ba màu chính khách yêu cầu giữ, chỉ được chỉnh sắc độ và phạm vi dùng.

## Màu

| Vai trò | Tỷ lệ | Tên | Hex | Dùng cho |
|---|---|---|---|---|
| Nền chính | 60% | White | `#FFFFFF` | Nền trang, card |
| Nền phụ | (trong 60%) | Mist | `#F3F5F7` | Section xen kẽ, ô nhập liệu |
| Màu chủ đạo | 30% | Navy | `#0A2338` | Chữ chính, header, hero, footer, section tối |
| Điểm nhấn | 10% | Lime | `#30D848` | Nút CTA, gạch chân menu đang chọn, số liệu trên nền navy, hình vẽ |
| Lime cho chữ | — | Lime Deep | `#1A7A2A` | Link, nhãn nhỏ, chữ xanh **trên nền trắng** |
| Chữ phụ | — | Slate | `#536573` | Mô tả, caption |
| Chữ phụ trên nền tối | — | Fog | `#C9D2DA` | Đoạn văn trên section navy |
| Trang trí | — | Steel | `#84919B` | Icon, viền đậm, chữ ≥ 24px. **Không** dùng cho chữ nhỏ trên nền trắng |
| Lỗi | — | Danger | `#B3261E` | Trạng thái lỗi, vạch gauge mức kém — **không** dùng lime cho đồ hoạ trạng thái |
| Cảnh báo | — | Warning | `#A8560B` | Trạng thái cần chú ý |

Màu phụ trong palette gốc (dùng rất ít): Phthalo `#1C3F20`, Blue `#2787D8`, Orange `#D87827`.

## Contrast (đã đo bằng `tools/contrast.py`)

| Chữ | Nền | Tỷ lệ | Kết luận |
|---|---|---|---|
| Navy `#0A2338` | White | 16.03:1 | AAA |
| Navy | Mist `#F3F5F7` | 14.66:1 | AAA |
| Navy | Lime `#30D848` | 8.43:1 | AAA → **nút lime dùng chữ navy** |
| Lime `#30D848` | Navy | 8.43:1 | AAA → chữ/số lime trên section navy đọc tốt |
| Lime `#30D848` | White | **1.90:1** | **FAIL** → không bao giờ dùng lime làm chữ trên nền trắng |
| Lime Deep `#1A7A2A` | White | 5.44:1 | AA |
| Slate `#536573` | White | 6.04:1 | AA |
| Fog `#C9D2DA` | Navy | 10.47:1 | AAA |
| Steel `#84919B` | White | 3.23:1 | Chỉ AA cho chữ lớn |
| Steel | Navy | 4.96:1 | AA |
| Danger `#B3261E` | White | 6.54:1 | AA (thêm 2026-12-08 cho trạng thái lỗi) |
| Warning `#A8560B` | White | 5.25:1 | AA (thêm 2026-12-08) |
| Lime `#30D848` | White | **1.90:1** | **FAIL cả mức 3:1 cho đồ hoạ** → không dùng lime làm vạch gauge/biểu đồ trên nền trắng; dùng Lime Deep hoặc Danger/Warning |

## Quy tắc dùng

- Nên: để lime xuất hiện ít nhưng ở chỗ quan trọng (CTA, trạng thái đang chọn, con số). Lime nổi nhất khi nằm trên nền navy.
- Nên: kèm chữ hoặc icon cho trạng thái "đang chọn", không chỉ đổi màu.
- Không nên: chữ trắng trên nền lime (1.90:1).
- Không nên: dùng Steel cho caption nhỏ trên nền trắng. Trong discovery kit PHTSO mình đã dùng Steel cho chữ phụ cỡ nhỏ; lần sau đổi sang Slate.
- Không nên: thay navy bằng xanh lá đậm như slide gốc của khách. Khách đã chốt navy là màu chủ đạo.

## Token

Xem [`tokens.css`](tokens.css).
