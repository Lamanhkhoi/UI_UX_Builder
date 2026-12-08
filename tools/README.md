# tools/

Script dùng chung cho mọi dự án. Chạy từ thư mục gốc của repo.

| Script | Làm gì | Ví dụ |
|---|---|---|
| [contrast.py](contrast.py) | Đo contrast WCAG, báo AA/AAA | `python tools/contrast.py "#30D848" "#FFFFFF"` · `python tools/contrast.py --table "#0A2338" "#30D848" "#FFFFFF"` |
| [palette-check.py](palette-check.py) | HSB brightness/saturation + chênh sáng container/nền (12% dark · 7% light) + contrast | `python tools/palette-check.py --pair "#141515" "#0B0D10"` · `python tools/palette-check.py "#0B0D10" "#F7F3E6"` |
| [screenshot.sh](screenshot.sh) | Chụp file HTML hoặc URL bằng Chrome/Edge headless | `bash tools/screenshot.sh demo.html out.png 375 812` |
| [export-skills.sh](export-skills.sh) | Copy skill UI/UX từ Hermes sang `skills/`, quét dữ liệu nhạy cảm, tạo `INDEX.md` | `bash tools/export-skills.sh --check` |
| [react-check/](react-check/) | Bundle `Component.jsx` thật + render React 19 StrictMode, mở bằng `file://`, lỗi ghi vào `window.__errs` | `cd tools/react-check && node build.mjs entries/pill-navbar.jsx` |
| [a11y-check/](a11y-check/) | Chạy **mọi** `demo.html` + `gallery.html`: lỗi console, tràn ngang 375/768/1280, axe-core (WCAG 2.1 AA, chỉ serious/critical). Dùng Chrome/Edge có sẵn (không tải Chromium). | `cd tools/a11y-check && npm run verify` · `npm run verify -- --only dialog` |
| ↳ `verify-browsers.mjs` | Như trên nhưng chạy **Firefox + WebKit** qua Playwright. Cần 1 lần: `npm i playwright` + `npx playwright install firefox webkit`. Tự dựng HTTP server nội bộ vì **WebKit chặn CSS qua `file://`** (CORS). | `npm run verify:browsers` · `npm run verify:firefox` · `npm run verify:webkit` |

## Ghi chú Windows (Git Bash)

- Chrome trên Windows cần đường dẫn dạng `C:/...`, không nhận `/c/...`. `screenshot.sh` tự đổi bằng `cygpath`.
- Trang web thật có thể không bao giờ "rảnh" (luôn còn request đang chạy), làm Chrome headless treo. Script đã bọc `timeout 40`.
- Xuất PDF từ HTML: `chrome --headless=new --no-pdf-header-footer --print-to-pdf=out.pdf file:///C:/...`.
- Xuất PDF từ DOCX khi máy không có LibreOffice: dùng Word qua COM (`pywin32`, `DispatchEx`). Xem skill `docx`.

Script nào chỉ dùng cho một dự án thì để trong dự án đó. Khi dự án thứ hai cần đến mới chuyển vào đây.
