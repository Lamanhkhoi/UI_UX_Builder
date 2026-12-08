# toast

Thông báo tạm thời: tối đa 3, tự đóng, tạm dừng khi hover/focus.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | feedback |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | shadcn dùng `sonner`; ở đây **tự viết** hook + vùng chứa (API lấy theo `toast`/`sonner` của shadcn, MIT, commit `c666d3c`) |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
const t = useToasts();

t.push({
  title: "Đã lưu công thức",
  desc: "Bún chả Hà Nội đã vào bộ sưu tập.",
  variant: "success",                 // info | success | danger
  action: { label: "Hoàn tác", onClick: undo },  // có action → 8s thay vì 5s
  duration: 5000,                     // hoặc Infinity
});

<ToastRegion toasts={t.toasts} onDismiss={t.dismiss} />
```

## Số đo / hành vi đã kiểm

| Kiểm | Kết quả |
|---|---|
| Bắn 5 liên tiếp | còn **3** (cái cũ nhất rời ngay, không xếp hàng chờ) |
| `role` | info/success → `status`; danger → `alert` (+ `aria-live` tương ứng) |
| Auto-dismiss | 5000ms; có `action` → 8000ms; `Infinity` → không tự đóng |
| Hover 5.6s | toast **vẫn còn**, `data-paused="true"` — thanh thời gian dừng |
| Bỏ hover 5.4s | toast biến mất |
| Focus vào nút trong toast | pause (WCAG 2.2.1: nội dung không được tự biến mất khi đang tương tác) |
| Vào 200ms / ra 150ms | nhanh nhưng không nháy |
| 375px | region full width dưới đáy, cách mép 12px |

## Pitfalls

1. **Không pause khi hover/focus** là lỗi a11y thật: người dùng đang đọc hoặc đang Tab vào nút "Hoàn tác" mà toast biến mất. WCAG 2.2.1 yêu cầu cho người dùng đủ thời gian.
2. **Mọi toast đều `role="alert"`** → screen reader ngắt lời người dùng cho mọi thông báo, kể cả "đã lưu". Chỉ lỗi mới `alert`; còn lại `status`.
3. **Xếp 10 toast** che mất nửa màn hình. Giới hạn 3 và bỏ cái cũ nhất.
4. **Toast chứa thông tin phải đọc lại** (mã đơn hàng, lỗi cần sửa) là sai công cụ — nó sẽ biến mất. Dùng banner/alert trong trang.
5. **Không có nút đóng** → người dùng không tắt được thông báo rác. Luôn có X.
6. **Vùng chứa chặn click** nếu không đặt `pointer-events: none` cho container và `auto` cho từng toast — vùng trống 360px ở góc phải sẽ nuốt click.

## Khi nào dùng toast

| Dùng | Không dùng |
|---|---|
| Kết quả của hành động vừa làm (đã lưu, đã gửi) | Lỗi cần sửa trong form → `alert` trong form |
| Mất kết nối tạm thời, đã tự thử lại | Thông tin phải đọc lại → banner |
| Có "Hoàn tác" cho hành động vừa xoá | Quyết định cần xác nhận → dialog |
