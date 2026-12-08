# tooltip

Nhãn phụ hiện khi hover/focus. Tự viết — không Radix.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | overlay (lớp thông tin, **không** phải overlay chặn) |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/tooltip.tsx` (MIT, commit `c666d3c`) — **tự viết lại** |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
<Tooltip content="Lưu vào bộ sưu tập" side="top">
  <button className="ui-btn" data-variant="outline" data-size="md" aria-label="Lưu">…</button>
</Tooltip>

// cần aria-describedby trên chính phần tử trigger:
<Tooltip content="Nhân bản (⌘D)">
  {(props) => <button {...props}>Nhân bản</button>}
</Tooltip>
```

## Hành vi đã kiểm

| Kiểm | Kết quả đo |
|---|---|
| Hover 150ms | **chưa** hiện (delay 400ms) |
| Hover 600ms | hiện, `role=tooltip`, `aria-describedby` = id tooltip |
| `Escape` | ẩn ngay + **bỏ** `aria-describedby` |
| Focus bàn phím | hiện trong **80ms** (không chờ 400ms) |
| Rời chuột / blur / bấm | ẩn (100ms, bấm thì ẩn ngay) |
| Gần đáy màn hình | tự lật `side=top→bottom` khi không đủ chỗ (đo `getBoundingClientRect` 4 phía) |
| Chạm (hover: none) | chỉ hiện khi focus bàn phím — không hiện khi tap |

## Pitfalls

1. **Gắn `aria-describedby` vĩnh viễn** làm screen reader đọc lại mô tả mỗi lần focus, kể cả khi tooltip không hiện → người dùng nghe thừa, và mô tả nói về thứ họ không thấy. Chỉ gắn khi đang hiện.
2. **`pointer-events: none` là bắt buộc.** Nếu tooltip nhận chuột, rê từ nút vào tooltip làm mất `mouseleave` → nhấp nháy.
3. **Không đặt nội dung tương tác trong tooltip** (link, nút). Tooltip không bẫy focus và không hover được ổn định → dùng popover cho nội dung cần bấm.
4. **Delay 400ms là để chống nhấp nháy** khi rê chuột qua hàng icon. Nếu < 300ms, di chuột qua 5 nút sẽ bật 5 tooltip liên tiếp.
5. **WCAG 1.4.13**: nội dung hiện khi hover phải đóng được mà không cần di chuột → phải có `Escape`.
6. Trên thiết bị chạm, tooltip hiện khi tap sẽ **che đúng thứ vừa chạm** → bản này ẩn hẳn với `@media (hover: none)`, chỉ hiện khi focus bàn phím.

## Tooltip vs title

`title` của HTML có delay ~1s, style do trình duyệt quyết, không style được, không hiện trên mobile, và screen reader xử lý khác nhau. Tooltip tự viết kiểm soát được cả 4 điểm đó. Dùng `title` chỉ khi cần gợi ý thô cho một iframe/ảnh và không muốn thêm JS.
