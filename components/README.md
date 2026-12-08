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
| neutral | navigation | [pill-navbar](neutral/navigation/pill-navbar/) | đợt 1 (21stdev): đủ trạng thái + mobile sheet + dark | chưa dùng (bài học) |
| neutral | navigation | [glass-menu](neutral/navigation/glass-menu/) | đợt 1 (21stdev): mở/đóng, inert, Escape, bấm ngoài, dark | chưa dùng (bài học) |
| neutral | section | [feature-accordion](neutral/section/feature-accordion/) | đợt 1 (21stdev): tự chuyển + tạm dừng + bàn phím + dark | chưa dùng (bài học) |
| neutral | form | [stepper-form](neutral/form/stepper-form/) | đợt 1 (21stdev): lỗi/hợp lệ/đang kiểm tra/đang gửi/lỗi máy chủ/xong | chưa dùng (bài học) |
| neutral | action | [button](neutral/action/button/) | đợt 2 (shadcn): 6 variant × 4 size, đủ trạng thái, truncate | chưa dùng (bài học) |
| neutral | data-display | [badge](neutral/data-display/badge/) | đợt 2 (shadcn): 5 variant, dot, 2 size | chưa dùng (bài học) |
| neutral | feedback | [alert](neutral/feedback/alert/) | đợt 2 (shadcn): 3 mức, có action, role đúng | chưa dùng (bài học) |
| neutral | form | [field](neutral/form/field/) | đợt 2 (shadcn): label/input/textarea, ARIA tự nối, error | chưa dùng (bài học) |
| neutral | overlay | [dialog](neutral/overlay/dialog/) | đợt 3: focus trap, inert nền, scroll lock, trả focus, 3 size | chưa dùng (bài học) |
| neutral | overlay | [dropdown-menu](neutral/overlay/dropdown-menu/) | đợt 3: arrow/Home/End, typeahead, Escape, 1 menu/lúc | chưa dùng (bài học) |
| neutral | overlay | [tooltip](neutral/overlay/tooltip/) | đợt 3: delay hover 400ms, focus tức thì, lật 4 hướng | chưa dùng (bài học) |
| neutral | navigation | [tabs](neutral/navigation/tabs/) | đợt 3: roving tabindex, arrow/Home/End, 2 variant | chưa dùng (bài học) |
| neutral | data-display | [card](neutral/data-display/card/) | đợt 4: tĩnh/link/button/flat, media 16:9, cắt 2/3 dòng | chưa dùng (bài học) |
| neutral | data-display | [table](neutral/data-display/table/) | đợt 4: sort 3 bước + aria-sort, empty, chọn dòng, cuộn trong khung | chưa dùng (bài học) |
| neutral | feedback | [skeleton](neutral/feedback/skeleton/) | đợt 4: 5 shape, shimmer 1.6s, aria-busy, lệch 0px khi dữ liệu về | chưa dùng (bài học) |
| neutral | feedback | [toast](neutral/feedback/toast/) | đợt 4: tối đa 3, pause khi hover/focus, role theo mức | chưa dùng (bài học) |

**Xem tất cả trong một trang: [`gallery.html`](gallery.html)** — foundations (contrast đo tại chỗ) → components → do/don't, có toggle light/dark. Chạy kiểm toàn bộ: `cd tools/a11y-check && npm run verify` (render + tràn 3 mốc + axe WCAG 2.1 AA).

Kiến trúc chung của nhóm `neutral`: **structure trong `styles.css`, skin trong `[data-variant]`/`[data-size]`** — màu chỉ qua biến vai trò. Skill `ui-component-library` giải thích lý do (lấy từ shadcn v4).

Style `neutral` dùng token [`colors/neutral-ink`](../colors/neutral-ink/) (light + dark). Mỗi component có `styles.css` dùng chung cho `demo.html` và `Component.jsx`, chỉ đọc biến vai trò. Muốn đổi sang màu brand thì viết file token khác cùng tên biến, không sửa component. Bản React chạy thử bằng [`tools/react-check`](../tools/react-check/).

Nguồn ý tưởng nhóm `neutral`: `Kedhareswer/21stdev-my-components` (**không license** → tự viết lại toàn bộ). Xem `learn/notes/2026-12-09-21stdev-batch-1/`.

Nguồn tham khảo code: `Kedhareswer/platform-prompt-alchemy-lab` và `interactive-periodic-table` (MIT) — xem `learn/notes/2026-12-08-kedhar-ui-patterns.md`.

Khi có từ 20 component trở lên thì làm một trang `gallery.html` để xem tất cả. ~~Chưa cần làm sớm.~~
→ **Đã làm** ở mốc 14 component: `gallery.html` cần sớm hơn dự kiến, vì kiến trúc token chỉ chứng minh được khi thấy mọi thứ cạnh nhau (và nó bắt lỗi contrast ngay trên trang).

Overlay (dialog/menu/tooltip) cần focus trap + portal nên **không nhúng** vào gallery — mỗi cái giữ demo riêng, gallery chỉ link tới.
