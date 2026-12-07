# UI_UX_Builder

Túi công cụ UI/UX của Lâm Anh Khôi. Mọi dự án, bài học và thứ tái dùng được (màu, font, animation, component, phong cách) đều để ở đây, xây dần theo thời gian.

> **Repo đang public.** Dữ liệu khách hàng nằm trong `projects/<tên>/private/` và đã bị `.gitignore` chặn. Xem mục *Quyền riêng tư* bên dưới.

## Bản đồ thư mục

| Thư mục | Chứa gì | Khi nào mở |
|---|---|---|
| [`projects/`](projects/) | Dự án của khách: discovery, IA, mockup, quyết định | Đang làm cho khách |
| [`builder/`](builder/) | Sản phẩm cá nhân, không thuộc khách nào | Làm cho bản thân |
| [`skills/`](skills/) | Skill UI/UX (`SKILL.md`) export từ Hermes, AI nào cũng đọc được | Muốn AI làm theo cách đã học |
| [`learn/`](learn/) | Tài liệu, video, docx để học → ghi chú → thành skill | Có tài liệu mới cần học |
| [`components/`](components/) | Component UI theo style/chủ đề, có demo + đủ trạng thái | Cần một khối giao diện có sẵn |
| [`styles/`](styles/) | "Công thức" phong cách: trỏ tới màu + font + animation | Chọn hướng thị giác cho dự án |
| [`colors/`](colors/) | Tổ hợp màu, vai trò 60/30/10, bảng contrast | Chọn hoặc kiểm tra màu |
| [`fonts/`](fonts/) | Phiếu font: license, hỗ trợ tiếng Việt, font đi cặp | Chọn font |
| [`animations/`](animations/) | Ý tưởng animation + **tên gọi chuẩn** + demo | Muốn mô tả/áp dụng một hiệu ứng |
| [`inspiration/`](inspiration/) | Ảnh/link tham khảo thô, chưa phân tích | Thấy cái gì đẹp thì bỏ vào |
| [`assets/`](assets/) | Icon, illustration, ảnh stock **kèm nguồn + license** | Cần tài nguyên hình ảnh |
| [`templates/`](templates/) | File mẫu để copy: discovery kit, khung Drive, decisions | Bắt đầu dự án mới |
| [`tools/`](tools/) | Script dùng chung: contrast, chụp màn hình, export skill | Cần tự động hoá việc lặp lại |

## Quy trình một dự án

```
1. Discovery      templates/discovery-kit  →  projects/<tên>/01-discovery
2. IA             sitemap, navbar, cấu trúc từng trang  →  02-ia
3. Mockup         2–3 phương án, chờ khách duyệt  →  03-mockups
4. Design system  styles/ + colors/ + fonts/  →  04-design-system
5. Code           ở repo riêng của dự án
6. Rút bài học    learn/notes  →  skills/ ; thứ tái dùng  →  components/ colors/ animations/
```

Bước 6 làm cho túi công cụ lớn dần. Xong dự án mà không rút được gì thì lần sau vẫn phải làm lại từ đầu.

## Quan hệ giữa các thư mục thư viện

`styles/` là **công thức**, còn `colors/`, `fonts/`, `animations/`, `components/` là **nguyên liệu**. Một style chỉ trỏ tới nguyên liệu bằng tên, không chép lại. Sửa mã màu ở `colors/` thì mọi style dùng màu đó tự đúng theo.

## Quyền riêng tư

- **Repo đang public, sẽ chuyển private.** Đổi sang private **không xoá** được những gì đã từng public (clone, fork, cache), nên dữ liệu khách chỉ commit **sau khi** đã chuyển private.
- Khi đã private: xoá dòng `projects/*/private/` trong `.gitignore`, rồi commit.
- Font: chỉ commit file font license mở (OFL như Google Fonts). Font mua/“personal use” chỉ ghi phiếu + link.
- Video: không commit file, chỉ lưu link + transcript + ghi chú.

Quy ước đặt tên và phiếu mẫu: xem [`CONVENTIONS.md`](CONVENTIONS.md).
