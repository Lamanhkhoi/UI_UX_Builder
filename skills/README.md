# skills/

Skill UI/UX ở dạng `SKILL.md` (front matter `name` + `description`, rồi phần hướng dẫn). Claude Code, Hermes, Codex và các harness đọc được định dạng này đều dùng được.

> **Đây là bản export, không phải bản chính.** Bản chính nằm trong Hermes profile (`%LOCALAPPDATA%/hermes/profiles/uiuxbuilder/skills/`). Sửa ở đây sẽ bị ghi đè ở lần export sau.

## Cập nhật

```bash
bash tools/export-skills.sh --check   # xem skill nào đã khác bản trong repo
bash tools/export-skills.sh           # copy sang, quét email/số điện thoại/token, tạo lại INDEX.md
```

Muốn export thêm skill nào thì thêm đường dẫn của nó vào [`EXPORT_LIST.txt`](EXPORT_LIST.txt).

## Dùng skill ở harness khác

- **Claude Code:** copy thư mục skill vào `~/.claude/skills/<tên>/` hoặc `.claude/skills/<tên>/` trong dự án.
- **Hermes (profile khác / máy khác):** đặt vào thư mục `skills/` của profile đó.
- **AI không hỗ trợ skill:** đưa nội dung `SKILL.md` vào phần ngữ cảnh (context) trước khi giao việc.

## Danh sách

Xem [`INDEX.md`](INDEX.md) (tự tạo khi export).
