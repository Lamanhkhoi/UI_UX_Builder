# Anti-slop: audit → direction → 9 pass

Nguồn: `github.com/heydamir/unslop` — Damir Sokolovsky (@heydamir), commit `8091f22`, repo tạo 2026-10-29, 22.7k★
Loại: skill Claude Code / Codex (Markdown + script), kèm 3 file example HTML
Ngày học: 2026-12-08 · Bản quyền: **CC BY 4.0** → được dùng, sửa, chia sẻ kể cả thương mại, **phải ghi credit + link repo**
Đọc hết chưa: **hết** `SKILL.md` (237 dòng), `references/signs.md` (122), `references/tokens.md` (139). Đọc một phần: `examples/dashboard.html` (60/190 dòng đầu). **Chưa đọc**: `visuals.md` (84), `effects.md` (113), `rtl.md` (111), `cjk.md` (34), `refs.md` (17), 3 script `.mjs`, `story video` pipeline — ghi rõ là *chưa kiểm chứng*.

## Ý chính (tối đa 7)

1. **Bỏ slop chỉ là nửa việc.** Màn sạch nhưng sản phẩm nào cũng dùng được thì đó là template tiếp theo. Mọi lần chạy phải kết thúc bằng màn mà **chỉ sản phẩm này** mới có — `SKILL.md` §What good looks like.
2. **Giàu nghèo nằm ở chỗ đặt richness.** Slop rải màu và hiệu ứng lên chrome (nền, nút, viền, label); craft giữ chrome im và dồn vào **1–2 moment nội dung** — `SKILL.md` dòng 19.
3. **Direction 5 dòng, lấy từ sản phẩm:** Product · Character · World · Moments · Signature. Từ bị cấm: clean, modern, sleek, minimal, premium (vì mô tả được mọi template) — `SKILL.md` §Direction.
4. **9 pass theo thứ tự cố định:** Spacing → Color → Icons → Copy → Type → Layout → Details → Visuals → Motion. Lý do thứ tự: spacing trước vì nhịp đúng thì mọi thứ đọc khác đi; **copy trước type/layout vì độ dài headline quyết định cỡ và vị trí**; visuals/motion cuối vì phải vừa một màn đã chạy được — `SKILL.md` dòng 45.
5. **Audit là danh sách dấu hiệu theo nhóm, mỗi dòng kèm chỗ xuất hiện + cách sửa** (surfaces, type, icons, spacing, copy, components, landing, visuals, motion) — `signs.md`.
6. **Số liệu dùng được ngay:** thang 4px (4…128), type scale (meta 12/16, body 14–15/20–22, page title 28–36/1.15, hero 56–72/1.02–1.08), radius (control 8–10, card 12–16, panel 14–20, nested = outer − padding), ramp graphite/warm/ink (dark `#0f0f10 #141415 #19191b #232325`), motion 120–180 / 160–220 / 300–500ms, easing một đường `cubic-bezier(.22,1,.36,1)` — `tokens.md`.
7. **Template check cuối cùng:** đổi tên sản phẩm sang đối thủ, nếu màn vẫn hợp thì direction chưa đủ mạnh — `SKILL.md` dòng 237.

## Ví dụ cụ thể (có số liệu)

- **Trước/sau trên cùng một dashboard** (demo trong folder này): nền `linear-gradient(#5b34b8→#170d3d)` + card glass `#2b1f6e` + glow `0 0 18px rgba(139,92,246,.7)` + `NAVIGATION` tracking `.14em` + `mt-[13px]`/`ml-[7px]` + sparkline trong 3 stat card + chart 2 series có `drop-shadow`.
- **Sau:** nền `#141415`, card `#19191b`, hairline `rgba(237,237,237,.08)`, accent `#f0a868`, row 36px gap 2, panel radius 16, `October 2026` thay `Welcome back, Damir 👋`, `+12% vs last month` thay `+12%!!`, sparkline bỏ, chart 1 accent + 1 neutral step.
- **Contrast đo bằng `tools/contrast.py`:** `#ededed/#141415` 15.73 AAA · `#a1a1a6/#141415` 7.16 AAA · `#85858b/#19191b` 4.79 AA · `#f0a868/#141415` 9.21 AAA · `#141415/#f0a868` 9.21 (chữ đậm trên nút accent).
- **Đo trong browser:** row 36px, gap 2px, side padding 24px, panel radius 16px, H1 weight 500 / 26px — khớp token, không phải "chắc là đúng".

## Áp dụng được vào đâu

| Ý | Dự án / thư mục |
|---|---|
| Toàn bộ quy trình audit → direction → 9 pass | skill `ui-anti-slop` (mới) |
| Ramp graphite + accent ember + thang 4px | dùng cho dashboard/portfolio cần dark UI tinh tế |
| Audit checklist | review Bảng tin / Công thức Green Bowl trước khi nộp |
| "1 bright element, chrome im" | landing portfolio cá nhân Khôi |
| Story video (morph CSS, redline) | **chưa làm** — cần Playwright + ffmpeg; để lần sau nếu Khôi muốn clip khoe |

## Kiểm chứng

| Ý | Cách kiểm | Kết quả |
|---|---|---|
| Ramp + accent đạt AA | `tools/contrast.py --table` 6 màu | đạt — 15.73 / 7.16 / 4.79 / 9.21 |
| Thang 4px + radius + type | đo `getComputedStyle` trong browser | đúng: row 36, gap 2, pad 24, radius 16, H1 500/26px |
| Morph chỉ đổi CSS | bấm Trước/Sau, HTML không đổi | đúng — `is-slop` ↔ `is-clean` |
| Bảng audit 14 dòng khớp thay đổi thật | đối chiếu từng dòng với demo | đúng |
| 375px | `scrollWidth == innerWidth` | đúng, 375 = 375 |
| `visuals.md`, `effects.md`, `rtl.md`, `cjk.md`, story video | chưa đọc / chưa chạy | **chưa kiểm chứng** |
| "Author's claim: 22.7k★, được dùng viral trên X" | chỉ đọc README | **chưa kiểm chứng** |

## Câu hỏi còn mở

- Story video pipeline (3 script `.mjs` + Playwright + ffmpeg) tạo clip 10s "tự unslop" — có đáng dựng cho portfolio không? Cần cài Playwright (~300MB).
- `rtl.md` / `cjk.md` hữu ích nếu sau này làm site tiếng Nhật (Khôi đang tự học) — chưa đọc.
- Có nên thêm một pass "accessibility" vào checklist? Bản gốc không có pass riêng, chỉ rải rác (contrast, focus ring) — chỗ này tôi thấy là lỗ hổng của unslop.

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| Audit → direction → 9 pass + token số | skill | `ui-anti-slop` |
| Demo before/after chạy được | artifact | `demo.html` + `preview.png` (59 KB) |
| Câu "credit CC BY 4.0" | bắt buộc | cuối demo.html + cuối skill |
| Story video / RTL / CJK | bỏ lần này | ghi "chưa kiểm chứng", link trong skill |
