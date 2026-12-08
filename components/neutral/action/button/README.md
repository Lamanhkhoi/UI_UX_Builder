# button

Style: [`styles/neutral`](../../../../colors/neutral-ink/) (token `neutral-ink`)
Loại: action
Tag: base · neutral · both themes
Dùng ở: chưa dùng (bài học)

Ý tưởng từ **shadcn/ui** (MIT, commit `c666d3c`, `apps/v4/registry/bases/radix/ui/button.tsx`) — **viết lại**: bỏ Radix `Slot`, bỏ Tailwind/CVA, thay prop `asChild` bằng prop `as`. Giữ kiến trúc gốc: cấu trúc trong CSS, `data-variant` / `data-size` làm da.

## Dùng khi / không dùng khi

- Dùng: mọi hành động một lần bấm (lưu, gửi, huỷ, mở).
- Dùng `size="lg"` (44px) cho hành động chính trên mobile.
- Không dùng: điều hướng sang trang khác → dùng thẻ `<a>` (component hỗ trợ qua prop `as`).
- Không dùng: nhãn dài hơn ~30 ký tự — đó là câu, không phải nhãn nút.
- Không dùng: để bấm chuyển tab (dùng `role="tab"`), để chọn một trong nhiều (dùng radio card).

## Biến thể

| `variant` | Da | Dùng cho |
|---|---|---|
| `default` | nền `--accent` (mực), chữ `--on-accent` | hành động chính — **một cái mỗi màn** |
| `secondary` | nền `--bg-subtle`, viền `--border` | hành động phụ cùng cấp |
| `outline` | nền trong, viền `--border-strong` | phụ, đứng cạnh nút đặc |
| `ghost` | trong suốt, hover `--bg-subtle` | hành động nhẹ trong hàng (Xem trước) |
| `destructive` | nền `--danger` 12%, chữ `--danger` | xoá/huỷ — không phải khối đỏ đặc, để không tranh chỗ với nút chính |
| `link` | như liên kết, gạch chân 1px | hành động ngang hàng về ngữ nghĩa với link |

| `size` | Cao | Padding ngang | Dùng |
|---|---|---|---|
| `xs` | 28 | 10 | trong bảng, tag hành động |
| `sm` | 32 | 12 | thanh công cụ, form dày |
| `md` (mặc định) | 36 | 16 | mặc định |
| `lg` | 44 | 20 | CTA mobile — 44 là ngưỡng touch target |
| `icon` / `icon-sm` / `icon-lg` | 36 / 32 / 44 | 0 | nút chỉ có icon (bắt buộc `aria-label`) |

## Trạng thái đã làm

- [x] default
- [x] hover — nền đổi bằng `color-mix`, kiểm bằng **chuột thật qua CDP** (`Input.dispatchMouseEvent`)
- [x] focus-visible — outline 2px offset 2px, kiểm bằng **Tab thật**, `:focus-visible` = true
- [x] active — dịch 1px (`translateY(1px)`), không scale
- [x] disabled — `opacity .5`, `pointer-events: none`, không nhận focus
- [x] aria-disabled — nhìn như disabled nhưng vẫn trong cây ARIA
- [x] nhãn dài — `.ui-btn--truncate` + `.ui-btn__label` cắt ellipsis
- [x] link toàn trang: prop `as="a"` → render `<a>`, có `role="button"` chỉ khi cần
- [x] dark theme

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| không tràn (`scrollWidth 375 = clientWidth 375`), nút dùng được ở 44px nếu là CTA | 768 = 768 | 1265 = 1265 (thanh cuộn 15px) |

## Accessibility

- Semantic: `<button type="button">` (không submit form ngoài ý muốn); `as="a"` thì là `<a href>`.
- Bàn phím: Enter/Space gốc của `<button>`; icon-only phải có `aria-label`.
- Contrast: nền `--accent` #18181B + chữ `--on-accent` #FFFFFF = **17.72:1**; viền `outline` `--border-strong` #71717A trên trắng **4.83:1**, trên nền tối #0F0F11 **3.96:1** (≥3:1 cho viền).
- `prefers-reduced-motion`: bỏ transition và bỏ cả dịch 1px.

## Số đo đã đo

| Đo | Kết quả |
|---|---|
| Cao xs/sm/md/lg | **28 / 32 / 36 / 44 px** |
| Transition | `0.15s` (đúng 150–250ms cho phản hồi UI) |
| Hover đổi nền | `rgb(24,24,27)` → `oklab(...)` (color-mix 88% accent + nền) |
| Dark: nút default | nền `oklab(...)` ≈ #FAFAFA, chữ `rgb(24,24,27)` |
| Focus outline | `2px rgb(24,24,27) offset 2px` |
| 375px | không tràn |
| Nút chữ 40 ký tự (trước khi có truncate) | làm trang tràn **27px** ở 375px → đã sửa bằng `.ui-btn--truncate` |

## Lỗi đã gặp

1. **Tràn 27px ở 375px** vì một nút có nhãn 40 ký tự + `white-space: nowrap`. Sửa: thêm `.ui-btn--truncate` (cắt ellipsis trong khung cha) thay vì bỏ `nowrap` — bỏ `nowrap` làm nhãn nút xuống 2 dòng, xấu hơn.
2. **`box-sizing` không đồng nhất:** `<button>` mặc định `border-box` nhưng input ở demo lại `content-box`, nên field cao 38px trong khi button 36px → form lệch hàng. Sửa: khai báo `box-sizing: border-box` ngay trong component, không dựa vào reset của dự án.
