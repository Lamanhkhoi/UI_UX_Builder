# learn/

Nơi đưa tài liệu cho AI học, rồi biến thành skill.

```
inbox/   Khôi bỏ tài liệu vào đây: docx, pdf, link video, ảnh chụp slide
notes/   AI tóm tắt: ý chính, ví dụ, điều áp dụng được, câu hỏi còn mở
done/    Tài liệu đã thành skill / component / style (ghi rõ thành cái gì)
```

## Quy trình

1. Bỏ file vào `inbox/`, đặt tên `YYYY-MM-DD-<chủ-đề>.<đuôi>`. Video thì tạo file `.md` chứa link (không commit file video).
2. Nhờ AI: "học `learn/inbox/<file>`". AI ghi `notes/<cùng-tên>.md` theo mẫu bên dưới.
3. Khôi đọc note, đánh dấu phần nào giữ.
4. Phần giữ được biến thành:
   - cách làm → skill trong Hermes, rồi export sang `skills/`
   - khối giao diện → `components/`
   - phong cách → `styles/`, màu → `colors/`, hiệu ứng → `animations/`
5. Chuyển file từ `inbox/` sang `done/`, thêm dòng vào bảng dưới.

## Mẫu note

```markdown
# <Chủ đề>
Nguồn: <file / link>   Ngày học: <YYYY-MM-DD>

## Ý chính (≤ 7 dòng)
## Ví dụ cụ thể
## Áp dụng được vào đâu (dự án / thư mục nào)
## Câu hỏi còn mở
## Đề xuất: thành skill / component / style / không giữ
```

## Đã học

| Tài liệu | Ngày | Thành |
|---|---|---|
| — | — | — |

> Tài liệu có bản quyền (sách, khóa học trả phí): khi repo còn public, chỉ để note tự viết, không để file gốc.
