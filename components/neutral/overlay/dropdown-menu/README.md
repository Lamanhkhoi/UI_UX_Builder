# dropdown-menu

Menu bấm-mở có đủ bàn phím, tự viết — không Radix.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | overlay |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/dropdown-menu.tsx` (MIT, commit `c666d3c`) — **tự viết lại** |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
<DropdownMenu
  align="start"                     // start | end
  portal={false}                     // true: thoát overflow:hidden (xem dưới)
  trigger={(props) => <button className="ui-btn" data-variant="outline" data-size="md" {...props}>Tài khoản</button>}
>
  <DropdownMenuLabel>khoi.nguyen@example.com</DropdownMenuLabel>
  <DropdownMenuItem shortcut="⌘S" onSelect={save}>Công thức đã lưu</DropdownMenuItem>
  <DropdownMenuSeparator />
  <DropdownMenuItem tone="danger" onSelect={logout}>Đăng xuất</DropdownMenuItem>
</DropdownMenu>
```

`trigger` nhận `(props, open)` — props đã có `aria-haspopup`, `aria-expanded`, `aria-controls`, `onClick`, `onKeyDown`, `ref`.

### `portal` — khi menu bị cắt

Mặc định menu nằm **absolute trong anchor** (dễ đọc, dính trigger khi cuộn). Nếu tổ tiên có
`overflow: hidden/auto` hoặc `transform`, menu sẽ bị cắt → dùng `portal`:

```jsx
<DropdownMenu portal align="end" …>
```

Khi `portal`, menu `createPortal` vào `document.body`, `position: fixed`, toạ độ tính từ
`trigger.getBoundingClientRect()`, kẹp trong viewport 8px, lật lên khi thiếu chỗ dưới, và
tính lại khi cuộn/đổi cỡ (không đóng như chế độ absolute).

Đo trong `tools/react-check/out/dropdown-portal` (2 menu trong khung `overflow:hidden` cao 64px):

| Chế độ | Kết quả |
|---|---|
| absolute | menu **bị cắt** — `menu.bottom > wrap.bottom` (`biCat: true`) |
| portal | `inBody: true`, `position: fixed`, `visible: true`, `left: 8` (kẹp margin) |

Cả hai vẫn đủ: focus item đầu → `ArrowDown` → `Escape` trả focus.

## Hành vi đã kiểm

| Kiểm | Kết quả đo |
|---|---|
| Mở bằng chuột | `aria-expanded=true`, `role=menu`, `aria-labelledby` trỏ trigger, focus vào **item đầu** |
| `ArrowDown` ×2 | tới item thứ 3 đúng thứ tự |
| Gõ `c` (typeahead) | nhảy tới "Công thức đã lưu" |
| `Enter` trên item | chọn, đóng, ghi readout |
| `Escape` | đóng + focus **về trigger**, `aria-expanded=false` |
| `Tab` | đóng (không nhốt Tab — menu không phải form) |
| Bấm ngoài | đóng |
| Hai menu cạnh nhau | mở cái thứ hai → cái thứ nhất **đóng ngay** |
| 375px | menu rộng 200px, mép phải 241 < 375, trang không tràn |
| Lật hướng | đo chỗ trống: không đủ dưới + trên rộng hơn → `data-placement="top"` |

## Pitfalls

0. **`hidden` không ẩn được menu.** `.ui-menu { display: grid }` có specificity cao hơn `[hidden]` của UA stylesheet → menu "đã đóng" vẫn hiển thị, `el.hidden` trả `true` nên test đọc property không phát hiện. Đã thêm `.ui-menu[hidden] { display: none }`. Kiểm bằng `el.checkVisibility()` và **ảnh chụp**, không đọc `.hidden`.
1. **Hai menu mở cùng lúc.** Mỗi instance tự quản `open`, nên mở menu B khi menu A đang mở sẽ để A lơ lửng. Fix: registry module-level (`closeOpenMenu`) — đóng cái khác trước khi mở. Đây là lỗi **chỉ thấy khi có ≥ 2 menu trên một trang**, tức là hầu như mọi app thật.
2. **Không được để `tabIndex=0` trên mọi item.** Roving tabindex (chỉ item đang focus `0`, còn lại `-1`) là thứ giữ Tab hoạt động đúng; nhưng với menu thì đơn giản hơn: menu nhận focus, item nhận focus bằng JS.
3. **`pointerdown` chứ không `click` để đóng khi bấm ngoài.** Với `click`, nếu người dùng bấm-giữ rồi kéo, menu còn mở trong lúc kéo. `pointerdown` capture đóng ngay.
4. **Đóng menu khi `scroll` là bug tự gây.** Bản đầu tôi đóng menu ở mọi sự kiện cuộn; `focus()` vào item đầu làm container `overflow:hidden` tự cuộn để lộ item → `scroll` → menu đóng ngay khi vừa mở. Triệu chứng: menu trong khung có `overflow` **không bao giờ mở được**, dù ngoài khung thì bình thường. Với menu absolute, cuộn không làm menu trôi (nó nằm trong anchor) → không cần đóng.
5. **Nếu tổ tiên có `overflow: hidden`**, menu absolute sẽ bị cắt. Dùng `portal` — xem mục trên. `portal` cần tự tính toạ độ (`position: fixed`) và reset `inset` của chế độ absolute, nếu không menu lệch đúng bằng chiều cao trigger.
6. Nhãn dài phải `max-width: 320px` + xuống dòng, nếu không menu rộng theo nội dung và tràn ở 375px.

## Khi nào dùng gì

- **dropdown-menu**: hành động (xoá, nhân bản, chuyển trạng thái) — mỗi item là một việc.
- **select**: chọn một giá trị trong danh sách, có ô tìm kiếm. Khác nhau ở chỗ select có `role="listbox"`/`option`, menu có `role="menu"`/`menuitem`. Đừng trộn.
