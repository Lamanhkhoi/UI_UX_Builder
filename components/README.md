# components/

Component UI dùng lại được, chia theo **style → loại component**. Mỗi component có bản HTML/CSS thuần (xem ngay, chép được sang dự án JSP/Servlet) và bản React khi cần.

Phiếu mẫu: [`_TEMPLATE.md`](_TEMPLATE.md).

## Cấu trúc

```
components/
└─ <style>/                  ví dụ corporate-b2b-navy
   └─ <loại>/                navbar, hero, card, button, form, footer...
      └─ <tên-component>/
         ├─ README.md        phiếu
         ├─ demo.html        HTML/CSS thuần, mở trực tiếp được
         ├─ Component.jsx    (tuỳ chọn) bản React
         └─ preview.png      ảnh chụp 1280px + 375px
```

Màu trong component **chỉ dùng biến vai trò** (`--text`, `--accent`, `--bg-inverse`…) từ `colors/<tổ-hợp>/tokens.css`. Không viết mã hex trực tiếp. Nhờ vậy đổi sang tổ hợp màu khác chỉ cần đổi file token.

## Mục lục

| Style | Loại | Component | Trạng thái | Dùng ở |
|---|---|---|---|---|
| corporate-b2b-navy | indicator | [score-gauge](corporate-b2b-navy/indicator/score-gauge/) | đủ trạng thái (default/loading/empty/3 mức) | chưa dùng |
| corporate-b2b-navy | form | [option-grid](corporate-b2b-navy/form/option-grid/) | đủ trạng thái (selected/disabled/empty/tìm kiếm) | chưa dùng |
| neutral | navigation | [pill-navbar](neutral/navigation/pill-navbar/) | đủ trạng thái + mobile sheet + dark | chưa dùng (bài học) |
| neutral | navigation | [glass-menu](neutral/navigation/glass-menu/) | mở/đóng, inert, Escape, bấm ngoài, dark | chưa dùng (bài học) |
| neutral | section | [feature-accordion](neutral/section/feature-accordion/) | tự chuyển + tạm dừng + bàn phím + dark | chưa dùng (bài học) |
| neutral | form | [stepper-form](neutral/form/stepper-form/) | lỗi/hợp lệ/đang kiểm tra/đang gửi/lỗi máy chủ/xong | chưa dùng (bài học) |

Style `neutral` dùng token [`colors/neutral-ink`](../colors/neutral-ink/) (light + dark). Mỗi component có `styles.css` dùng chung cho `demo.html` và `Component.jsx`, chỉ đọc biến vai trò. Muốn đổi sang màu brand thì viết file token khác cùng tên biến, không sửa component. Bản React chạy thử bằng [`tools/react-check`](../tools/react-check/).

Nguồn ý tưởng nhóm `neutral`: `Kedhareswer/21stdev-my-components` (**không license** → tự viết lại toàn bộ). Xem `learn/notes/2026-12-09-21stdev-batch-1/`.

Nguồn tham khảo code: `Kedhareswer/platform-prompt-alchemy-lab` và `interactive-periodic-table` (MIT) — xem `learn/notes/2026-12-08-kedhar-ui-patterns.md`.

Khi có từ 20 component trở lên thì làm một trang `gallery.html` để xem tất cả. Chưa cần làm sớm.
