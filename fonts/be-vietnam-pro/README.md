# Be Vietnam Pro

Tag: sans · geometric-humanist · trust · corporate
License: SIL Open Font License 1.1 — https://github.com/bettergui/BeVietnamPro
Nguồn: [Google Fonts](https://fonts.google.com/specimen/Be+Vietnam+Pro) · npm `@fontsource/be-vietnam-pro`
Tiếng Việt: có, font do nhóm thiết kế Việt Nam làm, ưu tiên tiếng Việt. Chưa chạy chuỗi thử dấu chồng trong repo này; lần dùng tới thì thử rồi ghi kết quả vào đây.

## Weight nên dùng

| Vai trò | Weight | Cỡ gợi ý (desktop) |
|---|---|---|
| Display / H1 | 800 | 48–58px, letter-spacing −0.03em |
| H2 | 800 | 32–38px |
| H3 / tiêu đề card | 700 | 18–22px |
| Body | 400 | 16px, line-height 1.6–1.7 |
| Nút, nhãn | 600–700 | 13–14px |
| Kicker (chữ in hoa nhỏ) | 800 | 11px, letter-spacing 0.16–0.18em |

Bộ 400 / 600 / 800 là đủ cho hầu hết trang.

## Đi cặp với

- Một mình nó là đủ, dùng weight để tạo phân cấp.
- Cần số liệu dạng bảng: thêm `font-variant-numeric: tabular-nums`.

## Nên / không nên

- Nên: tạo phân cấp bằng chênh lệch weight (400 ↔ 800), không cần thêm font thứ hai.
- Không nên: heading 800 với letter-spacing dương; chữ lớn đậm cần siết lại (âm).
- Khi xuất file sang Figma (SVG), máy khác có thể không cài Be Vietnam Pro. Lúc đó dùng Inter để text vẫn sửa được.

## Lịch sử

- Portfolio Prisca: bản React đầu dùng Montserrat Variable, sau đổi sang Be Vietnam Pro. Lý do đổi chưa được ghi lại; lần sau đổi font thì ghi lý do vào đây.

## Dùng ở

- Portfolio học thuật Prisca Vo
- projects/phtso (discovery kit, figure board)
