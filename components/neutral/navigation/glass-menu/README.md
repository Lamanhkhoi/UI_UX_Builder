# glass-menu

Style: trung tính, màu từ [`colors/neutral-ink`](../../../../colors/neutral-ink/)
Loại: navigation (menu gập, mở thành bảng nhiều cột)
Tag: portfolio · corporate · calm · editorial · both · airy
Dùng ở: chưa dùng (bài học)

Ý tưởng từ `21stdev/frosted-glass-menu` (repo `Kedhareswer/21stdev-my-components`, **không có license**). Code ở đây **tự viết lại**: bỏ nhân vật kéo vali và hạt nhiễu (chỉ để trang trí), rút ngắn thời gian, giới hạn stagger, sửa contrast và một lỗi cắt chữ ở mobile. Bản gốc tra ở `learn/sources/21stdev/src/components/frosted-glass-menu/` (chỉ có trên máy).

## Ý tưởng chính

1. **Mở bằng `grid-template-rows: 0fr → 1fr`.** Animate chiều cao "auto" mà không cần JS đo. Cách cũ `max-height: 0 → 999px` làm thời gian sai (999px chạy 0.36s nhưng panel thật chỉ 330px), còn cách này đi đúng bằng chiều cao thật.
2. **Panel đè lên trang, không đẩy trang xuống.** Root chỉ giữ 64px trong flow, card `position: absolute`. Mở menu không làm nội dung phía dưới nhảy (không có layout shift).
3. **Đóng đúng cách.** Có 4 cách đóng: nút, Escape (focus về nút), bấm ra ngoài kính, chọn một link. Panel đang gập mang `inert`, nên phím Tab không lọt vào link ẩn.
4. **`visibility` trễ đúng bằng thời gian đóng.** Trong lúc co lại vẫn thấy nội dung. Co xong mới `hidden`, để trình đọc màn hình không đọc nội dung đã đóng.

## Dùng khi / không dùng khi

- Dùng: site có 8–20 link chia nhóm (giới thiệu, dịch vụ, liên hệ), muốn một trang chủ thoáng và giấu điều hướng sau một nút.
- Không dùng: site chỉ có 3–5 trang (dùng `pill-navbar`, hiện link luôn thì bấm nhanh hơn 1 lần). Không dùng cho app có điều hướng liên tục (giấu menu thì mỗi lần chuyển trang tốn thêm 1 click).

## Props (bản React)

| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `columns` | `{ title, links: { label, href, current?, external? }[] }[]` | `[]` | 2–4 cột |
| `brand` / `brandHref` / `logo` | node / string / node | `"Lumen"` / `"/"` / dấu mặc định | |
| `cta` | `{ label, href, note? }` | — | nút bên phải + dòng ghi chú |
| `footer` | node | — | dòng cuối có kẻ trên |
| `open` / `defaultOpen` / `onOpenChange` | | uncontrolled, đóng | dùng được cả controlled |
| `fixed` | boolean | `false` | ghim lên đầu viewport |
| `maxWidth` | number \| string | `880` | |
| `closeOnNavigate` | boolean | `true` | |

## Trạng thái đã làm

- [x] default (đóng): thanh 64px
- [x] hover: link cuộn chữ + gạch chân quét. Các link khác lùi xuống `opacity .6`
- [x] focus-visible: vòng 2px trên toggle, logo, link, CTA
- [x] active / mở: chữ "Menu" cuộn thành "Đóng", 2 vạch xoay thành dấu ×
- [x] disabled: không áp dụng
- [x] danh sách dài: panel tối đa `100svh − 96px`, cuộn bên trong kính
- [x] nội dung dài tiếng Việt: "Nhận diện thương hiệu" xuống dòng đủ chữ ở 375px (xem lỗi 3)
- [x] dark: `data-theme="dark"`

## Responsive (theo bề rộng **panel**, container query)

| Panel | Bố cục |
|---|---|
| > 820px | các cột + CTA bên phải |
| 641–820px | CTA lên một hàng riêng phía trên |
| 331–640px | 2 cột, CTA full width, tắt hiệu ứng cuộn chữ |
| ≤ 330px | 1 cột |

Đo ở 375px: card 343px, lưới `137.5px 137.5px`, không tràn ngang.

## Accessibility

- Semantic: `<nav aria-label>`, `<button aria-expanded aria-controls>`, tiêu đề cột `<h2>`, `<ul>`.
- Tên nút đổi theo trạng thái: "Mở menu" / "Đóng menu" (chữ "Menu/Đóng" nhìn thấy được thì `aria-hidden` để không đọc 2 lần).
- Bàn phím: khi đóng, Tab đi qua logo → nút → ra ngoài, **không** vào link ẩn (đã kiểm). Escape đóng và trả focus về nút.
- Contrast: link `--text` trên kính sáng. Link bị làm mờ ở `.6` đo được **4.66:1** trên nền trắng (bản gốc `.38` chỉ khoảng **2.5:1**, không đạt).
- `prefers-reduced-motion`: mọi transition ≈ 0, panel mở và đóng tức thì.

## Số liệu

| Thứ | Giá trị | Vì sao |
|---|---|---|
| Mở | 0.36s `cubic-bezier(.2,.8,.2,1)` | panel đi khoảng 330px, dài hơn mức 250ms của nút cho khỏi giật. Bản gốc 0.6s, thấy chậm |
| Đóng | 0.24s | đóng nhanh hơn mở: người dùng đã quyết xong |
| Stagger | `100ms + min(i, 8) × 35ms` | mục cuối trễ tối đa 380ms. Bản gốc không giới hạn: 12 mục là 560ms |
| Kính | `blur(24px) saturate(1.15)`, nền `--glass` alpha .72 / .66 | nền phải trong suốt thì blur mới có tác dụng |
| Link | cao tối thiểu 40px, CTA 48px | |

## Lỗi / điểm yếu của bản gốc đã sửa

1. **Link mờ quá.** `.38` → khoảng 2.5:1. Sửa thành `.6` → 4.66:1.
2. **Stagger không giới hạn.** Index tăng theo số link, menu càng dài thì mục cuối càng xuất hiện muộn. Sửa bằng `min(var(--i), 8)`.
3. **Cắt chữ ở mobile** (lỗi của chính bản viết lại, tìm ra khi test): ở 375px link được xuống dòng, nhưng khung cuộn `.gm-roll` cao cố định 1 dòng, nên "Nhận diện thương hiệu" bị cắt còn "Nhận diện thương". Sửa: ở ≤ 640px tắt cuộn, `height: auto`.
4. **Chữ IN HOA toàn bộ link** ở bản gốc: với tiếng Việt, chữ hoa có dấu (GIỚI THIỆU, ẤN PHẨM) dày và đọc chậm hơn. Chỉ giữ in hoa cho tiêu đề cột 12px.

## Kiểm chứng (2026-12-09)

| Kiểm | Kết quả |
|---|---|
| Tab khi đóng | logo → nút → nút demo → body. Không vào link ẩn (`inert: true`) |
| Mở | cao 64 → 289 → 353 → 372 → 377px trong khoảng 0.3s |
| Hover | link đang trỏ `opacity 1`, link khác `.6` |
| Escape | đóng, focus về `.gm-toggle`, panel `visibility: hidden` |
| Bấm ngoài | đóng |
| React 19 StrictMode | mở / đóng / chọn link đóng menu, `inert` đúng, 0 lỗi console |
| 375px dark + light | không tràn, link dài xuống dòng đủ chữ (sau khi sửa) |
