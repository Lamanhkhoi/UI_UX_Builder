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
| — | — | Chưa có. Component đầu tiên sẽ là navbar dropdown của PHTSO, sau khi khách chốt phương án | — | — |

Khi có từ 20 component trở lên thì làm một trang `gallery.html` để xem tất cả. Chưa cần làm sớm.
