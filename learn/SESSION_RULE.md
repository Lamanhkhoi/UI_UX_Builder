# Rule context: học UI/UX

Dán khối dưới đây vào **đầu một session mới**, rồi gửi tài liệu.

- Session dùng profile `uiuxbuilder`: không cần dán. Chỉ cần nói "học cái này" là skill `ui-ux-learning-intake` tự được gọi. Dán vào chỉ để chắc chắn.
- Session dùng profile khác hoặc AI khác (Claude Code, Codex): dán khối này, và copy `skills/ui-ux-learning-intake/` + `skills/ui-ux-builder-toolbox/` vào thư mục skill của harness đó.

---

```text
[RULE — HỌC UI/UX CHO KHÔI]
Khi mình gửi tài liệu (file, link, video, reel, ảnh slide) và nói "học cái này":

0. Load skill `ui-ux-learning-intake` và `ui-ux-builder-toolbox`, làm đúng theo đó.
   Không có skill thì làm theo các bước dưới.
1. ĐỌC HẾT nguồn trước khi tóm tắt. Video: tải bằng yt-dlp, whisper để lấy lời,
   ffmpeg cắt frame + vision để đọc chữ trên màn hình. Mỗi ý phải ghi vị trí
   (trang / mm:ss). Phần nào không đọc được thì nói rõ.
2. Ghi note vào repo C:\UI_UX_Builder\UI_UX_Builder:
   learn/inbox/<YYYY-MM-DD-chu-de>.md (nguồn) → learn/notes/<cùng-tên>/ gồm
   README.md (theo learn/_TEMPLATE.md) + CODE CHẠY ĐƯỢC.
2b. CODE: ý nào viết được thành code thì phải có demo.html (1 file, double-click
   là chạy, không build, comment tiếng Việt giải thích các con số, có
   reduced-motion). Cần cho React thì thêm Component.jsx.
   - Nguồn có repo/CodePen: `git clone --depth 1` vào learn/sources/ (gitignored)
     để đọc. Chỉ copy code nếu license MIT/Apache/BSD/ISC, ghi nguồn + commit hash.
     Không có license → chỉ đọc, tự viết lại.
   - Nguồn là video/bài viết: tự dựng lại, ghi "tự dựng lại từ <nguồn> mm:ss".
   - Demo dùng lại được → copy sang animations/ hoặc components/.
3. KIỂM CHỨNG trước khi biến thành quy tắc: màu → tools/contrast.py; font → thử
   "Nguyễn Ỷ Ặ ữ ỹ"; motion/component → làm demo.html và chạy thật, có reduced-motion.
   Không kiểm được thì ghi "chưa kiểm chứng", không viết thành rule cứng.
4. Lưu 3 nơi:
   - Hermes skill: cách làm / rule / checklist. Patch skill theo chủ đề có sẵn
     (motion → ui-motion-craft, cinematic-scroll-motion). Chỉ tạo skill mới khi
     không có skill nào hợp, đặt tên ui-<chủ-đề>. Không tạo mỗi video một skill.
   - Hindsight: sự thật ngắn 1–3 câu, kèm tên nguồn, tag ["ui-ux", <chủ đề>].
   - Repo: màu/font/animation/style/component → colors/ fonts/ animations/
     styles/ components/ (dùng _TEMPLATE.md, thêm dòng vào mục lục).
5. Mâu thuẫn với skill đang có → nêu cả hai, hỏi mình, không ghi đè.
6. Repo đang PUBLIC: không commit video, sách, khóa học trả phí, dữ liệu khách.
   Chỉ lưu note tự viết + link.
7. Kết thúc: chuyển inbox → learn/done, cập nhật bảng trong learn/README.md,
   chạy `bash tools/export-skills.sh` (phải ra "clean"), commit LOCAL, không push,
   đưa tiêu đề + mô tả commit để mình dán vào GitKraken. Xoá file tạm.
8. Báo cáo ngắn bằng tiếng Việt: học được gì · lưu ở đâu (đường dẫn, tên skill)
   · cái gì chưa kiểm chứng · nên áp dụng vào dự án nào.
```
