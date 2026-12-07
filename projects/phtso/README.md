# PHTSO — corporate website

Website giới thiệu doanh nghiệp B2B trong ngành sourcing / supply chain. Không bán hàng, không giỏ hàng, người xem không cần đăng nhập.

- **Vai trò của Khôi:** UI/UX + frontend. Backend (sub-domain, trang quản trị nội dung) do nhóm khác lo.
- **Giai đoạn hiện tại:** IA, đang chốt navbar.
- **Dữ liệu khách:** nằm trong `private/` (gitignored khi repo còn public).

## Định hướng đã chốt (không chứa dữ liệu cá nhân)

- Nội dung xoay quanh **3 mảng dịch vụ**, đi thành một vòng: sourcing cho brand, tư vấn cho nhà máy, đào tạo nhân sự.
- **Người xem ưu tiên:** khách hàng / doanh nghiệp đầu tư nước ngoài. Tiếng Anh mặc định, có tiếng Việt.
- **Màu chính bắt buộc giữ:** Navy `#0A2338`, Lime `#30D848`, White `#FFFFFF`. Được chỉnh sắc độ và phạm vi dùng, nhưng ba màu phải luôn là màu chính.
  → [`colors/navy-lime-white`](../../colors/navy-lime-white/) · [`styles/corporate-b2b-navy`](../../styles/corporate-b2b-navy/)
- Có trang **Sản phẩm** (chỉ trưng bày), **Quy trình** (1 trang), **Mạng lưới nhà máy**.
- Nội dung giảng dạy: làm ở **giai đoạn 2**.

## Cấu trúc

```
phtso/
├─ README.md
├─ 02-ia/            (sắp có) navbar + cấu trúc từng trang
├─ 03-mockups/       (sắp có)
└─ private/          gitignored
   ├─ decisions.md   nhật ký quyết định
   └─ 01-discovery/  worksheet, figure board, editable SVG, reference board
```

## Đang chờ

- [ ] Chốt navbar (đề xuất phương án A: Solutions / Products / How We Work / About + nút Liên hệ)
- [ ] Khách gửi nội dung + ảnh qua thư mục Drive
- [ ] Các bước quy trình (5–6 bước)
- [ ] Company Profile bản đầy đủ
