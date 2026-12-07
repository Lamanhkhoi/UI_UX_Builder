# Discovery kit (chưa tách thành template)

Bộ kit dùng cho buổi gặp đầu với khách:
- Worksheet in A4 + bản Word gõ được.
- Figure board: 12 khung wireframe để khách chỉ tay chọn.
- Reference board: 6 website thật để hỏi "giống / không giống chỗ này".
- Editable SVG để kéo vào Figma.

Bản đầu tiên nằm trong `projects/phtso/private/01-discovery/` (gitignored), gồm cả script build trong `source/`.

## Việc cần làm để thành template

Script hiện **nhúng cứng nội dung PHTSO** (câu hỏi, tên khách, danh mục sản phẩm). Muốn dùng lại cần:

1. Tách nội dung ra file `questions.json`: phần, câu hỏi, lý do hỏi, lựa chọn, FIG.
2. Script chỉ đọc JSON + `colors/<tổ-hợp>/tokens.css`, rồi xuất HTML → PDF (Chrome headless) và DOCX (python-docx).
3. Bộ câu hỏi chung, giữ lại cho mọi khách:
   - định vị (site mới hay site cũ, đứng tên ai, người xem chính là ai)
   - mục tiêu và CTA
   - ngôn ngữ
   - navbar
   - nội dung và ảnh
   - thương hiệu
   - vận hành (ai cập nhật nội dung)
   - quyền dùng tên, logo, ảnh

Bài học từ lần đầu: hỏi bằng **hành vi**, không hỏi bằng thuật ngữ. Ví dụ hỏi "cô muốn tự đăng sản phẩm hay gửi người khác cập nhật?" thay cho "có cần CMS không?".

Làm việc này khi có khách thứ 2. Tách sớm hơn là đoán trước những gì cần dùng chung.
