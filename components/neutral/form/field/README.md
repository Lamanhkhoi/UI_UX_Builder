# field

Style: token `neutral-ink`
Loại: form
Tag: base · neutral · both themes · a11y
Dùng ở: chưa dùng (bài học)

Ý tưởng từ **shadcn/ui** (MIT, commit `c666d3c`, `bases/radix/ui/{field,input}.tsx`) — viết lại thành wrapper + control, nối ARIA tự động (bản gốc để người dùng tự nối `aria-describedby`).

## Dùng khi / không dùng khi

- Dùng: mọi ô nhập có label, đặc biệt khi có hint hoặc thông báo lỗi.
- Dùng cho cả `textarea` (cùng CSS, `min-block-size: 88px`).
- Không dùng: ô tìm kiếm trong navbar (không cần label hiển thị; dùng `aria-label`).
- Form tiếng Việt: đọc skill `ui-forms` trước (regex Unicode `\p{Lu}`, không dùng `[A-Z]`).

## Thành phần

| Phần | Ghi chú |
|---|---|
| `Field` | wrapper: label + control + hint/error, giữ context cho `Input`/`Textarea` |
| `Input` | tự lấy `id`, `aria-describedby`, `aria-invalid`, `aria-required` từ `Field` |
| `Textarea` | như `Input`, thêm `rows` |
| `.ui-field__hint` | 12px, `--text-muted` — ẩn khi có lỗi (không hiện 2 dòng phụ cùng lúc) |
| `.ui-field__error` | 12px `--danger` + icon + `role="alert"` |

## Trạng thái đã làm

- [x] default (rỗng + placeholder)
- [x] đã nhập
- [x] focus-visible — outline 2px offset 2px (kiểm bằng Tab thật)
- [x] error — viền `--danger` + text + icon + `aria-invalid="true"` + `role="alert"`
- [x] disabled — nền `--bg-subtle`, `cursor: not-allowed`, mờ 60%
- [x] required — dấu `*` (aria-hidden) + chữ "(bắt buộc)" cho screen reader
- [x] textarea nhiều dòng
- [x] hai cột (form đăng công thức) — xuống 1 cột dưới 560px
- [x] chữ tiếng Việt có dấu ("Phở bò Hà Nội", "Bánh mì chảo Sài Gòn")
- [x] dark theme qua token

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| 375 = 375; form 2 cột → 1 cột | 768 = 768 | 1280 = 1280 |

Breakpoint 560px là chỗ **đo được** form 2 cột bắt đầu chật (mỗi ô dưới 150px) — không đặt theo cảm giác.

## Accessibility

- Semantic: `<label for>` nối đúng `id`; hint/error nối qua `aria-describedby`; lỗi có `role="alert"`.
- Bàn phím: Tab đi qua từng control theo thứ tự DOM; outline thấy rõ.
- Không chỉ dùng màu: lỗi có **chữ + icon**, không phải chỉ viền đỏ.
- Contrast: viền control `--border-strong` #71717A trên trắng **4.83:1** (≥3:1), trên nền tối **3.96:1**; chữ hint `--text-muted` #52525B trên trắng **7.73:1**.
- `prefers-reduced-motion`: bỏ transition viền.
- **XSS:** demo có ô nhập + vùng hiển thị; nội dung render bằng `textContent`. Gõ `<img src=x onerror=alert(1)>` → `window.__xss = 0`, ô ra đúng chuỗi văn bản, **0 phần tử con** (không tạo `<img>`).

## Số đo đã đo

| Đo | Kết quả |
|---|---|
| Cao control | **36px** — bằng đúng `button` size md (sau khi sửa `box-sizing`) |
| textarea | min 88px |
| Lỗi `box-sizing` | trước khi sửa: control **38px** (content-box) vs button 36px → form lệch 2px mỗi hàng |
| XSS | `window.__xss = 0`, output children = 0 |
| Focus | `:focus-visible` = true sau Tab thật; outline `2px` |
| 375/768/1280 | không tràn mốc nào |

## Lỗi đã gặp

**Control cao 38px thay vì 36px.** Nguyên nhân: `<input>` trong demo tính `content-box` (chưa có reset), nên `block-size: 36px` + viền 1px = 38. Khi ghép với button (36) thì mỗi hàng lệch 2px, và trong form nhiều hàng thì lệch cộng dồn thành "form nghiêng". Sửa: khai báo `box-sizing: border-box` trong chính component — không dựa vào reset của dự án, vì component sẽ được copy sang dự án khác.
