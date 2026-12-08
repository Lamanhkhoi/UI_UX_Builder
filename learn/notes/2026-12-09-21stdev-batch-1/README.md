# 21stdev — đợt 1: điều hướng, section, form

Nguồn: [`Kedhareswer/21stdev-my-components`](https://github.com/Kedhareswer/21stdev-my-components) · Tác giả: Kedhareswer · Loại: code repo (React + TS + Tailwind)
Ngày học: 2026-12-09 · Bản quyền: **repo không có license** (GitHub API trả `"license": null`) → chỉ đọc, **tự viết lại toàn bộ**, không copy code
Bản để đọc: `learn/sources/21stdev/` (junction tới `Documents/design-corpus`, gitignored). Bản copy ngày 2026-12-01 (theo thời gian file), cũ hơn HEAD hiện tại `6bc00df` (2026-12-08); không xác định được commit chính xác của bản copy.
Đọc hết chưa: đọc **toàn văn** 4 file `.tsx` + 4 README: `ink-pill-navbar` (244 dòng), `frosted-glass-menu` (746), `dot-matrix-feature-accordion` (1123), `cascade-signup-form` (579). Chuỗi font base64 nhúng trong file đã bỏ qua vì không phải logic.
Phạm vi: **chỉ học**, chưa áp dụng vào dự án khách nào.

## Ý chính (tối đa 7)

1. **Hai lớp chồng nhau + `clip-path: inset()`** cho pill điều hướng: chữ đổi màu đúng tại mép pill. Hai mép chạy hai tốc độ (dẫn 0.36s, đuổi 0.72s có overshoot), nên pill giãn ra khi chạy. — `ink-pill-navbar.tsx:38-48, 139-161`
2. **`grid-template-rows: 0fr → 1fr`** để animate chiều cao "auto" mà không cần JS đo, kèm `visibility` trễ đúng bằng thời gian đóng. — `frosted-glass-menu.tsx:238-252`
3. **Đuổi theo mục tiêu đang chạy bằng hàm mũ** `1 − e^(−dt/τ)`, τ = 70ms. `transition` không làm được vì mục tiêu đổi trong lúc chạy. — `dot-matrix-feature-accordion.tsx:868-911`
4. **"Ra hết rồi mới vào"** khi đổi nội dung: ra 140ms → đổi → vào 240ms, không lúc nào có 2 lớp chồng nhau. — `dot-matrix…tsx:48-50, 817-830`
5. **Báo lỗi sau khi rời ô** (`touched`), khi bấm tiếp thì rung 1 lần, focus ô lỗi đầu, đọc qua `aria-live`. Kiểm tra email với máy chủ ngay khi rời ô. — `cascade-signup-form.tsx:249-311`
6. **Chạy lại animation CSS không cần remount**: xen kẽ 2 tên keyframes giống hệt nhau (`shake-a` / `shake-b`). — `cascade…tsx:76-77, 148-149`
7. **Một vòng `rAF` ghi thẳng DOM** cho thanh thời gian và tự chuyển mục, không re-render React mỗi frame. Dừng khi ra khỏi màn hình (IntersectionObserver) hoặc khi tab ẩn. — `dot-matrix…tsx:841-863`

## Ví dụ cụ thể (có số liệu, đo thật)

| Hiện tượng | Số đo |
|---|---|
| Pill: mép sau vượt đích | 12.8px (HTML), 15.5px (React), rồi về đúng 280px |
| Panel đuổi hàng (τ = 70ms) | lệch 120px → 34px (127ms) → 6.3px (214ms) → 0 (555ms) |
| Chữ cuộn ở 1.2em | font 16px ascent + 4px descent = 20px > 18px → bản sao lòi thành gạch trên chữ "p" |
| Link mờ khi hover link khác | `.38` → khoảng 2.5:1 (không đạt) · `.6` → 4.66:1 (đạt AA) |
| Stagger không giới hạn | 12 mục × 40ms + 120ms = 560ms · có giới hạn `min(i, 8)` → tối đa 380ms |
| Regex mật khẩu ASCII | `mậtkhẩuđẹp1` được 3 điểm "Khá" (qua ngưỡng) · regex Unicode: 2 điểm |
| Nhịp tự chuyển | bản gốc 1850ms · mô tả 18 từ cần 4.3–5.4s đọc → dùng 6000ms |
| Navbar đầy đủ | rộng 598px → ngưỡng mobile 640px (không phải 760px) |

## Code

Code nằm ở `components/` vì đây là thư viện dùng lại. Note này chỉ trỏ tới.

| Component | Ý số | Tệp | Nguồn code |
|---|---|---|---|
| [pill-navbar](../../../components/neutral/navigation/pill-navbar/) | 1 | `demo.html`, `Component.jsx`, `styles.css`, `preview.png` | tự viết lại từ `ink-pill-navbar` (bỏ GSAP) |
| [glass-menu](../../../components/neutral/navigation/glass-menu/) | 2 | như trên | tự viết lại từ `frosted-glass-menu` (bỏ mascot) |
| [feature-accordion](../../../components/neutral/section/feature-accordion/) | 3, 4, 7 | như trên | tự viết lại từ `dot-matrix-feature-accordion` (bỏ canvas) |
| [stepper-form](../../../components/neutral/form/stepper-form/) | 5, 6 | như trên | tự viết lại từ `cascade-signup-form` (bỏ panel ảnh) |
| [neutral-ink](../../../colors/neutral-ink/) | — | `tokens.css` light + dark | tự làm, contrast đo bằng `tools/contrast.py` |
| [react-check](../../../tools/react-check/) | — | `build.mjs` | công cụ chạy thử `Component.jsx` thật (React 19 StrictMode) |

## Kiểm chứng

| Ý | Cách kiểm | Kết quả |
|---|---|---|
| 1 | lấy mẫu `clip-path` mỗi 0.1s, chuột thật qua CDP | đúng |
| 2 | đo chiều cao card 64 → 377px, Tab khi đóng không vào link ẩn | đúng |
| 3 | ghi vị trí panel từng frame | đúng, hội tụ ở 555ms |
| 4 | lấy mẫu opacity snippet | đúng, không chồng lớp |
| 5 | luồng 3 bước, email đã dùng, lỗi máy chủ | đúng (sau khi sửa race condition) |
| 6 | bấm 2 lần → class `is-shake` → `is-shake-b` | đúng |
| 7 | hover / tạm dừng / ra màn hình → đứng yên 6.5s | đúng |

## Câu hỏi còn mở

- Ngưỡng 6000ms cho tự chuyển chỉ là ước tính theo tốc độ đọc 200–250 từ/phút (**chưa kiểm chứng** với người dùng thật).
- `backdrop-filter` tốn GPU trên máy yếu; chưa đo FPS khi cuộn trang dài dưới glass-menu.
- Đợt 2–3 (8 pattern còn lại) chưa làm.

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| 1, 3, 4, 6, 7 + stagger cap + line-height cuộn chữ | skill | `ui-motion-craft` |
| 5 + regex Unicode + race `focusout` + 16px input | skill mới | `ui-forms` |
| 2 + inert + `querySelector` nhiều selector | skill | `ui-forms` (phần focus) và `ui-motion-craft` (phần 0fr→1fr) |
| Token trung tính | artifact | `colors/neutral-ink/` |
| 4 component | artifact | `components/neutral/` |
| Cách test `Component.jsx` | tool + skill | `tools/react-check/`, `ui-ux-builder-toolbox` |
