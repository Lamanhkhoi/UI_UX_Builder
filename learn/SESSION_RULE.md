# Rule context: học UI/UX

Dán khối dưới đây vào **đầu một session mới**, rồi gửi tài liệu.

- Session dùng profile `uiuxbuilder`: không cần dán. Chỉ cần nói "học cái này" là skill `ui-ux-learning-intake` tự được gọi. Dán vào chỉ để chắc chắn.
- Session dùng profile khác hoặc AI khác (Claude Code, Codex): dán khối này, và copy `skills/ui-ux-learning-intake/` + `skills/ui-ux-builder-toolbox/` vào thư mục skill của harness đó.

Cập nhật lần cuối: 2026-12-09 (thêm chuẩn component, `tools/react-check`, mốc responsive phải đo, chia đợt, "học chưa áp dụng cho khách").

---

```text
[RULE — HỌC UI/UX CHO KHÔI]  (bản 2026-12-09)
Khi mình gửi tài liệu (file, link, video, reel, ảnh slide, repo) và nói "học cái này":

0. Load skill `ui-ux-learning-intake` và `ui-ux-builder-toolbox`, làm đúng theo đó.
   Không có skill thì làm theo các bước dưới.
   ĐÂY LÀ VIỆC HỌC: không áp dụng vào dự án khách (PHTSO…) hay Green Bowl
   trừ khi mình nói rõ.
1. ĐỌC HẾT nguồn trước khi tóm tắt. Video: tải bằng yt-dlp, whisper để lấy lời,
   ffmpeg cắt frame + vision để đọc chữ trên màn hình. Mỗi ý phải ghi vị trí
   (trang / mm:ss / file:dòng). Phần nào không đọc được thì nói rõ.
2. Ghi note vào repo C:\UI_UX_Builder\UI_UX_Builder:
   learn/inbox/<YYYY-MM-DD-chu-de>.md (nguồn) → learn/notes/<cùng-tên>/ gồm
   README.md (theo learn/_TEMPLATE.md) + CODE CHẠY ĐƯỢC.
2b. CODE: ý nào viết được thành code thì phải có demo.html (1 file, double-click
   là chạy, không build, comment tiếng Việt giải thích các con số, có
   reduced-motion). Cần cho React thì thêm Component.jsx.
   - Nguồn có repo/CodePen: `git clone --depth 1` vào learn/sources/ (gitignored)
     để đọc. Kho lớn nằm sẵn trên máy → link junction vào learn/sources/<tên>.
     Chỉ copy code nếu license MIT/Apache/BSD/ISC, ghi nguồn + commit hash.
     Không có license (vd 21stdev) → chỉ đọc, TỰ VIẾT LẠI, ghi
     "ý tưởng từ <nguồn>/<slug>, tự viết lại".
   - Nguồn là video/bài viết: tự dựng lại, ghi "tự dựng lại từ <nguồn> mm:ss".
2c. COMPONENT dùng lại được → components/<style>/<loại>/<tên>/ gồm
   demo.html + Component.jsx + styles.css (dùng CHUNG cho cả 2) + README.md
   + preview.png (< 300 KB). Bài học chưa gắn khách → style `neutral`, màu lấy
   từ colors/neutral-ink/tokens.css (chỉ dùng biến vai trò, không hard-code hex,
   có light + dark), README ghi "Dùng ở: chưa dùng (bài học)".
   Bỏ trang trí nặng (GSAP, canvas, three.js, nhân vật) nếu không học được
   nguyên tắc gì từ nó. Nhiều component → chia đợt ~4 cái, xong mỗi đợt đưa
   demo cho mình xem rồi mới làm tiếp.
3. KIỂM CHỨNG trước khi biến thành quy tắc (chạy thật, ghi số đo vào README):
   - Màu → tools/contrast.py (chữ ≥ 4.5:1, viền control ≥ 3:1).
   - Font/chữ → thử "Nguyễn Ỷ Ặ ữ ỹ"; form có tiếng Việt → regex Unicode (\p{Lu}).
   - Component: đủ trạng thái default/hover/focus/active/disabled (+ loading/
     empty/error nếu có dữ liệu), dùng được bằng bàn phím, reduced-motion,
     motion UI 150–250ms. Đo 375 / 768 / 1280px, không tràn ngang.
   - Mốc responsive phải ĐO: đo bề rộng thật của component rồi đặt breakpoint
     ngay trên số đó (vd navbar 598px → 640px), không đoán.
   - Component.jsx → tools/react-check (`node build.mjs entries/<tên>.jsx`,
     React 19 StrictMode), window.__errs phải là []. Hover React test bằng
     chuột thật qua CDP (Input.dispatchMouseEvent), không dispatchEvent.
   - Gõ thử `<img src=x onerror=…>` vào ô nhập: không được chạy.
   Không kiểm được thì ghi "chưa kiểm chứng", không viết thành rule cứng.
4. Lưu 3 nơi:
   - Hermes skill: cách làm / rule / checklist. Patch skill theo chủ đề có sẵn:
     motion → ui-motion-craft, cinematic-scroll-motion · form → ui-forms ·
     màu/layout → ui-visual-design · picker/score → ui-selection-and-scores ·
     bỏ "AI slop" → ui-anti-slop · kho tham khảo → design-reference-corpus.
     Chỉ tạo skill mới khi không có skill nào hợp, đặt tên ui-<chủ-đề>.
     Không tạo mỗi nguồn một skill.
   - Hindsight: sự thật ngắn 1–3 câu, kèm tên nguồn, tag ["ui-ux", <chủ đề>].
   - Repo: màu/font/animation/style/component → colors/ fonts/ animations/
     styles/ components/ (dùng _TEMPLATE.md, thêm dòng vào mục lục README
     của thư mục đó).
5. Mâu thuẫn với skill đang có → nêu cả hai, hỏi mình, không ghi đè.
6. Repo đang PUBLIC: không commit video, sách, khóa học trả phí, dữ liệu khách,
   code clone (learn/sources/), node_modules, tools/react-check/out/.
   Dữ liệu mẫu dùng email @example.com (privacy scan bắt email thật).
7. Kết thúc: chuyển inbox → learn/done, cập nhật bảng trong learn/README.md,
   chạy `bash tools/export-skills.sh` (phải ra "clean"), `git add` đúng đường
   dẫn đã sửa (không `git add -A`), commit LOCAL, không push, đưa tiêu đề +
   mô tả commit để mình dán vào GitKraken. Xoá file tạm trong scratch.
8. Báo cáo ngắn bằng tiếng Việt: học được gì · lưu ở đâu (đường dẫn, tên skill)
   · lỗi tìm thấy + đã sửa · cái gì chưa kiểm chứng · nên áp dụng vào dự án nào
   (chỉ gợi ý, chưa làm).
```
