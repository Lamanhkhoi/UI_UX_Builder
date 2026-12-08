# pill-navbar

Style: trung tính, màu từ [`colors/neutral-ink`](../../../../colors/neutral-ink/). Đổi file token là đổi brand.
Loại: navigation (thanh điều hướng ngang)
Tag: portfolio · saas · corporate · calm · both · balanced
Dùng ở: chưa dùng (bài học)

Ý tưởng từ `21stdev/ink-pill-navbar` (repo `Kedhareswer/21stdev-my-components`, **không có license**). Toàn bộ code ở đây là **tự viết lại**: bỏ GSAP, đổi easing sang hàm tự viết, thêm bản mobile và sửa 3 lỗi (xem cuối file). Bản gốc để tra cứu nằm ở `learn/sources/21stdev/src/components/ink-pill-navbar/` (gitignored, chỉ có trên máy).

## Ý tưởng chính

1. **Hai lớp chồng nhau.** Lớp dưới là chữ thường. Lớp trên là bản sao đảo màu (nền mực, chữ trắng) bị `clip-path: inset()` cắt chỉ còn đúng khung pill. Vì vậy chữ đổi màu đúng tại mép pill, kể cả khi mép cắt ngang giữa một chữ cái. Nếu làm kiểu "đổi màu chữ khi hover" thì không có hiệu ứng này.
2. **Hai mép chạy hai tốc độ.** Mép phía đang đi tới **dẫn** (0.36s, `easeOutCubic`), mép kia **đuổi** (0.72s, `easeInOutBack(1.3)`: ghì lại rồi vượt quá đích). Pill giãn ra khi chạy rồi nảy nhẹ khi dừng. Đo thật: mép sau vượt đích **12.8px** (bản HTML) và **15.5px** (bản React), sau đó về đúng 280px.
3. **Đo một lần, animate bằng số đã cache.** `ResizeObserver` cùng `document.fonts.ready` đo vị trí các link. Mỗi frame chỉ ghi lại chuỗi `clip-path`, không đọc layout, nên không bị layout thrash.

## Dùng khi / không dùng khi

- Dùng: site có 3–6 mục điều hướng, muốn navbar có cá tính nhưng vẫn nhẹ (không cần thư viện).
- Không dùng: menu có trên 6 mục hoặc có mega-menu (dùng `glass-menu`). Không dùng cho app dashboard, vì người dùng rê chuột qua navbar hàng trăm lần mỗi ngày và hiệu ứng sẽ thành phiền.

## Props (bản React)

| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `items` | `{ label, href }[]` | bắt buộc | 3–6 mục |
| `brand` | node | — | logo / wordmark bên trái |
| `brandHref` | string | `"/"` | |
| `current` | number | `-1` | index trang hiện tại → chấm nhỏ + `aria-current="page"` |
| `cta` | `{ label, href }` | — | nút bên phải, có vệt mực quét khi hover |
| `label` | string | `"Điều hướng chính"` | `aria-label` của `<nav>` |

Bản HTML: sửa mảng `ITEMS`, `CURRENT`, `CTA` ở đầu `<script>` trong `demo.html`.

## Trạng thái đã làm

- [x] default: chấm dưới mục hiện tại
- [x] hover: pill chạy tới, chữ cuộn từng ký tự (trễ 16ms mỗi ký tự)
- [x] focus-visible: pill đi theo focus. Vòng focus vẽ ở **cả hai lớp**, nên pill nằm ở đâu cũng thấy
- [x] active: pill bị nén `scaleY(.86)` rồi bật lại, 0.5s
- [x] disabled: không áp dụng (link điều hướng không có trạng thái disabled)
- [x] mobile: navbar hẹp hơn 640px (đo theo **bề rộng navbar**, container query) chuyển thành nút Menu và danh sách dọc. Escape đóng và trả focus về nút
- [x] nội dung dài / tiếng Việt: "Giới thiệu", "Ấn phẩm" không lòi bản sao (xem lỗi 1)
- [x] dark: cùng component, chỉ đổi `data-theme="dark"`

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| nút Menu + sheet dọc, mỗi mục 48px, không tràn ngang | ngang đủ 4 mục + CTA, bar rộng 598px (đo) | như 768 |

Ngưỡng 640px chọn theo số đo: navbar đầy đủ rộng **598px**. Bản đầu mình đặt 760px nên ở 768px (vùng chứa 736px) bị chuyển sang mobile dù còn thừa 138px. Đo lại ở 672px (vùng chứa 640px) thì dùng mobile, 768px thì hiện ngang.

## Accessibility

- Semantic: `<nav aria-label>`, `<ul>`, `<a aria-current="page">`. Lớp mực `aria-hidden`. Chữ cuộn `aria-hidden`, tên link lấy từ `<span class="pn-sr">`. Cây accessibility đọc đúng: "Trang chủ", "Giới thiệu", "Dự án", "Ấn phẩm", mỗi tên một lần.
- Bàn phím: Tab đi qua từng link và pill đi theo. Tab sang link kế bên **không** co pill về tâm (đo: độ rộng nhỏ nhất khi chuyển là 94px).
- Contrast: chữ `--text` trên `--bg` 17.72:1. Chữ `--on-accent` trên pill 17.72:1. Vòng focus trong pill dùng `--bg` trên `--accent`.
- `prefers-reduced-motion`: pill nhảy thẳng tới mục (đo: `inset(0px 97px 0px 204px)`, khớp hộp "Dự án"). Chữ không cuộn, không có animation lúc vào trang.

## Số liệu

| Thứ | Giá trị | Vì sao |
|---|---|---|
| Mép dẫn | 0.36s `easeOutCubic` | đến nhanh để pill phản hồi kịp con trỏ |
| Mép đuổi | 0.72s `easeInOutBack(1.3)` | gấp đôi mép dẫn → pill giãn rõ, rồi vượt nhẹ |
| Vào từ ngoài | 0.42s `easeOutBack(1.6)` | bung ra từ tâm mục |
| Rời hàng | 0.4s `easeInCubic` | co về tâm, tăng tốc rồi biến mất |
| Chữ cuộn | 0.55s, trễ 16ms/ký tự | "Giới thiệu" 10 ký tự → ký tự cuối trễ 144ms |
| Chiều cao link | 48px | trên 44px (vùng chạm tối thiểu) |

## Lỗi của bản gốc đã sửa

1. **Bản sao lòi vào khi cuộn.** Bản gốc đặt dòng cao `1.2em` (18px ở cỡ 15px). Đo thật: font cao 16px ascent + 4px descent = **20px**, lớn hơn 18px, nên đuôi chữ "p" của bản sao phía trên hiện thành một gạch nhỏ. Sửa thành `1.5em` (22.5px). *Lúc đầu mình đoán lỗi là "cắt dấu tiếng Việt", nhưng chụp ảnh ở DPR 3 thì thấy dấu vẫn nguyên. Lỗi thật là bản sao bị lòi.*
2. **Vòng focus bị che.** Bản gốc vẽ `:focus-visible` ở lớp dưới, mà lớp mực nằm đè lên đúng ô đó, nên khi pill ở trên link đang focus thì không thấy vòng. Sửa: vẽ thêm vòng `--bg` ở lớp mực (`[data-focus]`).
3. **Tab làm pill co rồi bung lại.** Bản gốc gọi `leave()` ở mỗi `blur`, nên Tab từ mục 1 sang mục 2 thì pill co về tâm rồi bung ra lại. Sửa: nếu `relatedTarget` là link khác trong hàng thì bỏ qua `leave()`.

Thêm so với bản gốc: bản mobile (bản gốc chỉ thu nhỏ chữ, 5 mục ở 375px sẽ chật), và khi rời chuột mà đang có focus bàn phím thì pill quay về mục đang focus.

## Kiểm chứng (2026-12-09)

| Kiểm | Cách | Kết quả |
|---|---|---|
| Hover HTML | `pointerenter` mục 0 → 3, lấy mẫu `clip-path` mỗi 0.1s | mép phải tới trước, mép trái vượt 12.8px rồi về 280px |
| Hover React | chuột thật qua CDP, React 19 StrictMode | vượt 15.5px rồi về 280px, 0 lỗi console |
| Tab | 4 lần Tab, theo dõi `clip-path` | không co về tâm (nhỏ nhất 94px), `data-focus` đúng mục |
| 375px | đo `scrollWidth` | không tràn, sheet 5 mục × 48px, Escape đóng và focus về nút |
| 672 / 768px | đo `display` của nút Menu | 672: mobile · 768: ngang, bar 598px |
| Reduced motion | emulate `prefers-reduced-motion` | nhảy thẳng, `transition-duration` ≈ 0 |
| Dark | `data-theme="dark"` | chụp ảnh, đọc rõ |
