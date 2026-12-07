# Khung thư mục Drive gửi khách

Khách bỏ nội dung + ảnh vào đây, chia theo **từng trang trên navbar**, để FE lấy ra là ráp được ngay. Đổi tên các thư mục `03…07` theo sitemap của dự án.

```
<DU-AN>-Website-Noi-dung/
├─ 00_DOC-TRUOC/
│   ├─ Huong-dan            (Doc)   cách bỏ file, đặt tên, kích thước ảnh: copy mục "Hướng dẫn cho khách" bên dưới
│   └─ Tien-do              (Sheet) mỗi trang 1 dòng: đã gửi / thiếu gì / FE đã nhận
├─ 01_Thuong-hieu/          logo SVG/AI + PNG nền trong suốt, brand guideline, company profile
├─ 02_Trang-chu/            anh-hero/, logo-khach-hang/, Trang-chu (Doc)
├─ 03_<Trang-A>/            noi-dung (Doc) + anh/
├─ 04_<Danh-sach-san-pham>/ San-pham (Sheet) + 1 thư mục ảnh cho mỗi danh mục
├─ 05_<Trang-B>/
├─ 06_Ve-chung-toi/         Ve-cong-ty (Doc), Founder (Doc), anh/
├─ 07_Lien-he/              Lien-he (Doc): email nhận form, điện thoại, địa chỉ, mạng xã hội
├─ 09_Giai-doan-2/          chưa cần gửi
└─ 99_Chua-phan-loai/       không biết để đâu thì bỏ vào đây
```

## Nguyên tắc

- **Nội dung dạng danh sách** (sản phẩm, đối tác, nhân sự) → **Google Sheet**: mỗi cột là một trường dữ liệu, mỗi dòng là một mục. FE chuyển thẳng sang JSON.
- **Nội dung dạng văn** → **Google Doc** có sẵn tiêu đề cố định (H1/H2) và bảng 2 cột EN | VI nếu web song ngữ.
- Có cột `hien_thi` (Y/N) để khách ẩn một dòng mà không phải xoá.

## Cột mẫu cho Sheet sản phẩm

`ma` · `ten_en` · `ten_vi` · `danh_muc` · `mo_ta_en` · `mo_ta_vi` · `chat_lieu` · `moq` · `thi_truong` · `chung_nhan` · `anh` · `hien_thi`

## Hướng dẫn cho khách (copy vào Doc `Huong-dan`)

| Loại ảnh | Tỷ lệ | Tối thiểu | Định dạng |
|---|---|---|---|
| Hero trang chủ | 16:9 | 2400×1350 | JPG |
| Sản phẩm | 4:5 | 1200×1500 | JPG/PNG, nền sạch |
| Nhà máy / quy trình / hoạt động | 3:2 | 1800×1200 | JPG |
| Chân dung | 4:5 | 1200×1500 | JPG |
| Logo | — | — | SVG, hoặc PNG nền trong suốt |

1. **Gửi ảnh gốc, không gửi qua Zalo/Messenger.** Ảnh qua app chat bị nén nhỏ, phóng lên trang sẽ mờ.
2. **Đặt tên file không dấu, không khoảng trắng.** Ví dụ `app-001-1.jpg`, trùng `ma` trong Sheet.
3. Chưa có thì ghi "chưa có" vào Sheet Tiến độ, đừng để trống.

## Chia sẻ

Chia sẻ cho **từng email cụ thể**, quyền Editor cho khách, Viewer cho nhóm. Không bật "Ai có link cũng xem được", vì thư mục thường có thông tin nội bộ của khách.
