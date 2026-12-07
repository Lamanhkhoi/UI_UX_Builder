# Quy ước

## Đặt tên

- Thư mục và file: **chữ thường, tiếng Anh, nối bằng gạch ngang**, không dấu, không khoảng trắng.
  `navy-lime-white`, `fade-up-reveal`, `corporate-b2b-navy`.
- Thư mục gốc dùng số nhiều: `colors/`, `fonts/`, `components/`.
- Thư mục bắt đầu bằng `_` là thư mục hệ thống: `_archive/`, `_TEMPLATE.md`.
- Bước trong dự án đánh số để giữ thứ tự: `01-discovery`, `02-ia`, `03-mockups`.
- Ảnh trong dự án: `<mã>-<số>.jpg`, ví dụ `app-001-1.jpg`.

## Mỗi mục thư viện là một thư mục có `README.md`

Copy `_TEMPLATE.md` của thư mục đó thành `<tên-mục>/README.md` rồi điền. Sau đó **thêm một dòng vào bảng mục lục** trong `README.md` của thư mục cha. Mục không có trong mục lục coi như không tồn tại, vì sẽ không ai tìm thấy.

## Tag dùng chung

Ghi trong phiếu ở dòng `Tag:` để tìm bằng `grep -r "Tag:.*b2b"`.

| Nhóm | Giá trị |
|---|---|
| Ngành | `b2b` `corporate` `education` `food` `fashion` `portfolio` `saas` `ecommerce` |
| Mood | `trust` `calm` `bold` `playful` `luxury` `editorial` `technical` |
| Nền | `light` `dark` `both` |
| Mật độ | `airy` `balanced` `dense` |

## Liên kết giữa các mục

Trỏ bằng đường dẫn tương đối, không chép nội dung:

```
Màu:       ../../colors/navy-lime-white/
Font:      ../../fonts/be-vietnam-pro/
Animation: ../../animations/fade-up-reveal/
Dùng ở:    projects/phtso
```

## Tiêu chuẩn tối thiểu cho mọi thứ đưa vào thư viện

- **Contrast**: chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1. Đo bằng `python tools/contrast.py`.
- **Tiếng Việt**: thử chuỗi `Nguyễn Ỷ Ặ ữ ỹ` với mọi font trước khi ghi "hỗ trợ tiếng Việt".
- **Motion**: 150–250ms cho UI, có bản thay thế khi bật `prefers-reduced-motion`.
- **Component**: đủ trạng thái default / hover / focus / active / disabled; loading và empty nếu có dữ liệu.
- **Nguồn**: mọi thứ lấy từ ngoài phải ghi nguồn + license.

## Commit

- Tiêu đề: `<loại>(<phạm vi>): <mô tả>`. Loại: `feat` `docs` `chore` `fix` `refactor`.
  Ví dụ: `feat(colors): add navy-lime-white palette`.
- Không commit `projects/*/private/` khi repo còn public.
- File xuất từ script (PDF, PNG, DOCX) chỉ commit khi nhỏ và cần xem ngay. Còn lại ghi lệnh build trong README.

## Skill

- **Bản chính nằm trong Hermes profile** (`%LOCALAPPDATA%/hermes/profiles/uiuxbuilder/skills/`). Thư mục `skills/` ở đây là **bản export**.
- Không sửa trực tiếp trong `skills/`, vì lần export sau sẽ ghi đè. Sửa trong Hermes rồi chạy `bash tools/export-skills.sh`.
- Chỉ export skill UI/UX. Danh sách nằm trong `skills/EXPORT_LIST.txt`.
