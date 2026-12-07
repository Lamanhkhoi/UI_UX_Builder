# tools/

Script dùng chung cho mọi dự án. Chạy từ thư mục gốc của repo.

| Script | Làm gì | Ví dụ |
|---|---|---|
| [contrast.py](contrast.py) | Đo contrast WCAG, báo AA/AAA | `python tools/contrast.py "#30D848" "#FFFFFF"` · `python tools/contrast.py --table "#0A2338" "#30D848" "#FFFFFF"` |
| [screenshot.sh](screenshot.sh) | Chụp file HTML hoặc URL bằng Chrome/Edge headless | `bash tools/screenshot.sh demo.html out.png 375 812` |
| [export-skills.sh](export-skills.sh) | Copy skill UI/UX từ Hermes sang `skills/`, quét dữ liệu nhạy cảm, tạo `INDEX.md` | `bash tools/export-skills.sh --check` |

## Ghi chú Windows (Git Bash)

- Chrome trên Windows cần đường dẫn dạng `C:/...`, không nhận `/c/...`. `screenshot.sh` tự đổi bằng `cygpath`.
- Trang web thật có thể không bao giờ "rảnh" (luôn còn request đang chạy), làm Chrome headless treo. Script đã bọc `timeout 40`.
- Xuất PDF từ HTML: `chrome --headless=new --no-pdf-header-footer --print-to-pdf=out.pdf file:///C:/...`.
- Xuất PDF từ DOCX khi máy không có LibreOffice: dùng Word qua COM (`pywin32`, `DispatchEx`). Xem skill `docx`.

Script nào chỉ dùng cho một dự án thì để trong dự án đó. Khi dự án thứ hai cần đến mới chuyển vào đây.
