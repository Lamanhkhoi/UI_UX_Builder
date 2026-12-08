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

Nguồn tham khảo code: `Kedhareswer/platform-prompt-alchemy-lab` và `interactive-periodic-table` (MIT) — xem `learn/notes/2026-12-08-kedhar-ui-patterns.md`.

Khi có từ 20 component trở lên thì làm một trang `gallery.html` để xem tất cả. Chưa cần làm sớm.
