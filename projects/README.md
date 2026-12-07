# projects/

Dự án làm cho khách hàng. Dự án đã xong thì chuyển vào [`_archive/`](_archive/).

## Đang làm

| Dự án | Loại | Giai đoạn | Repo code |
|---|---|---|---|
| [phtso](phtso/) | Corporate website B2B (sourcing) | IA: chốt navbar | chưa tạo |

## Khung một dự án

```
<tên>/
├─ README.md          tóm tắt công khai được: loại dự án, giai đoạn, cấu trúc
├─ 01-discovery/      câu hỏi, worksheet, câu trả lời của khách
├─ 02-ia/             sitemap, navbar, cấu trúc từng trang
├─ 03-mockups/        phương án A/B/C cho từng trang + phương án đã chọn
├─ 04-design-system/  tokens, component spec riêng của dự án
└─ private/           (gitignored) dữ liệu khách, decisions.md, tài liệu gốc
```

Copy `templates/decisions.md` vào `private/decisions.md` ngay khi bắt đầu dự án. Mỗi lần khách chốt điều gì thì thêm một dòng. Lý do: thông tin khách đưa thường rải rác trong chat, file và cuộc gọi. Không ghi một chỗ thì 2 tuần sau sẽ không nhớ ai đã chốt gì, chốt khi nào.
