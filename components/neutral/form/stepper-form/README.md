# stepper-form

Style: trung tính, màu từ [`colors/neutral-ink`](../../../../colors/neutral-ink/)
Loại: form (đăng ký nhiều bước, có thanh tiến trình)
Tag: saas · education · trust · both · balanced
Dùng ở: chưa dùng (bài học)

Ý tưởng từ `21stdev/cascade-signup-form` (repo `Kedhareswer/21stdev-my-components`, **không có license**). Code ở đây **tự viết lại**: bỏ panel ảnh và pháo giấy, đổi sang tiếng Việt, sửa regex mật khẩu cho chữ có dấu, sửa một số lỗi accessibility. Bản gốc tra ở `learn/sources/21stdev/src/components/cascade-signup-form/` (chỉ có trên máy).

## Ý tưởng chính

1. **Chỉ báo lỗi sau khi người dùng rời ô** (`touched`), không báo khi họ đang gõ. Bấm "Tiếp tục" thì đánh dấu mọi ô của bước đó, **rung 1 lần** các ô lỗi, focus vào ô lỗi đầu tiên, và đọc lỗi qua `aria-live`.
2. **Kiểm tra email với máy chủ khi rời ô**: có vòng xoay, khoá nút trong lúc chờ, báo "email đã có tài khoản" ngay ở bước 1 thay vì đợi tới cuối mới báo.
3. **Độ mạnh mật khẩu hiển thị 3 lớp**: 4 vạch, chữ ("Yếu / Trung bình / Khá / Mạnh"), và checklist 4 tiêu chí. Không chỉ dựa vào màu.
4. **Hướng trượt theo chiều đi**: tới thì trượt từ phải 26px, lùi thì trượt từ trái. Các ô trễ 60ms nối tiếp nhau.

## Dùng khi / không dùng khi

- Dùng: form có 6–10 trường chia được thành nhóm có nghĩa (tài khoản → bảo mật → hồ sơ). Mỗi bước nhìn thấy ít trường nên đỡ ngợp.
- Không dùng: form chỉ có 2–4 trường (để 1 trang, chia bước chỉ tốn thêm click). Không dùng khi người dùng cần xem lại toàn bộ trước khi gửi mà không có bước "xem lại".

## Props (bản React)

| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `title` / `subtitle` | string | "Tạo tài khoản" / … | |
| `roles` | string[] | 5 vai trò | bước 3 |
| `checkEmail` | `(email) => Promise<string>` | — | trả chuỗi lỗi, hoặc `""` nếu email còn trống |
| `onSubmit` | `(values) => Promise` | — | resolve = xong; `throw new Error(msg)` = hiện `msg` |

Export thêm để test riêng: `checks`, `strength`, `validateStep`, `EMAIL_RE`, `LEVELS`.

## Trạng thái đã làm

- [x] default: nhãn nổi nằm trong ô
- [x] focus: viền 2px, nhãn thu lên `scale(.75)`
- [x] lỗi: viền và nhãn `--danger`, dòng lỗi có icon + chữ, `aria-invalid`, `aria-describedby`
- [x] hợp lệ: dấu ✓ tự vẽ (`stroke-dashoffset`)
- [x] đang kiểm tra email: vòng xoay + khoá nút (chỉ ở bước 1)
- [x] đang gửi: nút "Đang tạo tài khoản" + `aria-busy`
- [x] lỗi máy chủ: hộp `role="alert"`, nút trở lại bình thường
- [x] xong: "Chào An!" (lấy **chữ cuối** của họ tên vì tên gọi tiếng Việt đứng cuối), focus vào tiêu đề
- [x] quay lại: giữ nguyên dữ liệu đã nhập
- [x] dark: `data-theme="dark"`

## Responsive

| 375px | ≥ 768px |
|---|---|
| thẻ full width (343px). Thanh bước chỉ hiện nhãn bước **đang làm** (nhãn khác ẩn kiểu sr-only) | thẻ tối đa 480px, giữa trang, hiện đủ 3 nhãn |

## Accessibility

- Semantic: `<form novalidate aria-labelledby>`, `<ol aria-label="Tiến trình">` + `aria-current="step"`, `<fieldset><legend>` cho nhóm vai trò, `<label for>` cho mọi ô.
- Bàn phím: Enter để gửi bước. Lỗi thì focus nhảy vào ô lỗi đầu tiên. Sang bước có nhóm radio thì focus vào mục **đang chọn**.
- Ô nhập **16px**: iOS Safari tự phóng to trang khi focus vào ô có chữ dưới 16px (bản gốc 15px).
- Viền ô dùng `--border-strong`, đạt 4.83:1 (≥ 3:1 cho viền control).
- `prefers-reduced-motion`: không rung, không trượt, không vẽ dấu ✓ dần. Vòng xoay chờ **vẫn quay** (vì đó là thông tin "đang chờ") nhưng chậm lại còn 1.6s/vòng.

## Lỗi của bản gốc đã sửa

1. **Regex mật khẩu chỉ hiểu ASCII.** `[A-Z]` không nhận "Đ". `[^A-Za-z0-9]` coi "à", "ẹ" là **ký hiệu**. Đo bằng Node:

   | Mật khẩu | Bản gốc | Bản này (`\p{Lu}`, `[^\p{L}\p{N}]`) |
   |---|---|---|
   | `mậtkhẩuđẹp1` | 3 điểm "Khá", **qua ngưỡng** dù không có chữ hoa hay ký hiệu | 2 "Trung bình", bị chặn |
   | `Đàlạt2026` | 3, nhưng vì tính nhầm "à" là ký hiệu, "Đ" không được tính là chữ hoa | 3, "Đ" được tính là chữ hoa |
   | `đàlạtđẹp` | 2 | 1 |

2. **Nhãn nổi quá nhỏ:** 15px × .76 = 11.4px. Sửa: 16px × .75 = 12px.
3. **Thanh độ mạnh chỉ có màu**, chữ "Weak/Strong" chỉ nằm trong `aria-label`. Sửa: hiện chữ cạnh thanh.

## Lỗi của chính bản viết lại, tìm ra khi test

1. **Race condition khi chuyển bước (bản HTML):** `render()` xoá ô email đang focus, Chrome vẫn bắn `focusout` cho phần tử đã bị xoá, nên email bị kiểm tra thêm 1 lần và nút "Tiếp tục" ở bước 2 **bị khoá 0.7s**. Sửa: bỏ qua phần tử `!isConnected`, và chỉ khoá nút khi đang ở bước có email.
2. **Mất focus khi gõ (bản React):** viết `key={k + shake}` để chạy lại hiệu ứng rung, nhưng lỗi xuất hiện hay biến mất cũng làm React **mount lại input** và mất focus. Sửa: xen kẽ 2 class `is-shake` / `is-shake-b` dùng 2 keyframes giống hệt nhau.
3. **`querySelector("a:checked, a")`** trả về phần tử đứng trước trong DOM, không theo thứ tự ưu tiên, nên focus rơi vào radio đầu thay vì radio đang chọn. Sửa: thử từng selector theo thứ tự.
4. **Chèn HTML:** màn hình "xong" nối tên người dùng vào `innerHTML`. Sửa: `textContent`. Thử với `<img src=x onerror=…>`: không chạy.
5. **Thanh bước tràn ở 375px**: "Hồ sơ" bị đẩy ra sát mép thẻ. Sửa: ở màn hẹp chỉ hiện nhãn bước đang làm.

## Kiểm chứng (2026-12-09)

| Kiểm | HTML | React 19 StrictMode |
|---|---|---|
| Để trống → Tiếp tục | 2 ô rung, focus "name", `aria-live` đọc 2 lỗi | như HTML |
| Gõ vào ô đang lỗi | — | focus giữ nguyên, lỗi biến mất |
| `da-dung@example.com` | vòng xoay + khoá nút, sau đó báo "đã có tài khoản" | như HTML |
| Sang bước 2 ngay | nút **không** bị khoá (sau khi sửa) | không bị khoá |
| `mậtkhẩuđẹp1` / `Đàlạt-2026` | Trung bình / Mạnh | `strength` = 2 / 4 |
| Quay lại | giữ mật khẩu, trượt từ trái | — |
| Radio khi quay lại | focus "Lập trình" (đang chọn) | như HTML |
| Lỗi máy chủ | `role="alert"`, nút trở lại | — |
| Chèn `<img onerror>` | không chạy, 0 thẻ img | không chạy |
| 375px dark | không tràn, ô 16px, chỉ hiện nhãn bước hiện tại | — |
| Reduced motion | `animation-name: none` cho rung và trượt | — |
