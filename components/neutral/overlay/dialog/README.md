# dialog

Modal có đủ hành vi a11y, tự viết — không Radix, không Base UI.

| | |
|---|---|
| Style | `neutral` (màu từ `colors/neutral-ink/tokens.css`, light + dark) |
| Loại | overlay |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/dialog.tsx` (MIT, commit `c666d3c`) — **tự viết lại** phần hành vi, vì bản gốc là wrapper quanh Base UI |
| File | `demo.html` · `Component.jsx` · `styles.css` (dùng chung) · `README.md` · `preview.png` |

## Vì sao có component này

Tự dựng modal là chỗ dễ sai nhất trong toàn bộ UI: focus lọt ra nền, Escape không đóng, đóng xong mất chỗ, screen reader đọc cả trang phía sau. Mỗi lỗi đều **không** hiện ra khi test bằng mắt.

## API

```jsx
<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Xoá công thức này?"
  description="Công thức và 4 lần nấu đã ghi sẽ bị xoá."
  size="md"                 // sm | md | lg
  footer={<>…nút…</>}
  initialFocus="[data-autofocus]"
  closeOnBackdrop
  closeOnEscape
>
  …nội dung…
</Dialog>
```

| Prop | Mặc định | Ghi chú |
|---|---|---|
| `size` | `md` | sm 360 · md 480 · lg 640 (`min(92vw, …)`) |
| `closeOnBackdrop` | `true` | bấm overlay hoặc vùng đệm quanh panel |
| `closeOnEscape` | `true` | |
| `showClose` | `true` | nút X ở góc |
| `initialFocus` | — | selector; mặc định phần tử focusable đầu |

## Hành vi đã kiểm

| Kiểm | Kết quả đo |
|---|---|
| `role=dialog` + `aria-modal=true` + `aria-labelledby`/`aria-describedby` | đủ, id trỏ đúng tiêu đề/mô tả |
| Autofocus | vào `[data-autofocus]` (nút Xoá), không phải nút X |
| Focus trap: Tab **12 lần** | 12/12 lần focus ở trong panel |
| `Escape` | đóng, `aria-expanded`/state reset, focus **về đúng trigger** |
| Nền `inert` | `element.focus()` gọi vào nút phía sau → **bị chặn**; bấm chuột vào nút phía sau → overlay nhận (đóng) |
| Khoá cuộn | scrollbar 15px → `padding-right: 15px`, `scrollY` giữ 0, đóng xong trả `0px` |
| 375px | panel rộng **345px** (= 92vw), `left 16`, trang không tràn ngang (`overflowX 0`) |
| Đóng | 150ms, ngắn hơn enter 250ms |
| Hai dialog cùng lúc | mở cái mới thì cái cũ ẩn **ngay** (không chờ 150ms → không chồng) |

## Pitfalls (đã gặp thật)

1. **`inert` chặn người dùng, không chặn `element.click()`.** Test tự động kiểu `btn.click()` sẽ "mở được dialog khi nền đang inert" và bạn tưởng có lỗi. Phải test bằng chuột thật (CDP `Input.dispatchMouseEvent`) hoặc kiểm `focus()` bị chặn.
2. **Dùng `aria-hidden` thay `inert` sẽ bị Chrome chặn** khi focus đang nằm trong cây đó ("Blocked aria-hidden on element because its descendant retained focus") → accessibility tree vẫn giữ nội dung. `inert` lo cả focus lẫn screen reader, chỉ cần một cái.
3. **Đóng có animation thì phải giữ panel 150ms.** Nếu unmount ngay, focus trả về trigger khi panel còn đang animate → Chrome bắn `focusout` cho phần tử đã rời DOM.
4. **Thiếu `padding-right` khi khoá cuộn** → trang nhảy ngang đúng bằng bề rộng scrollbar (15px trên Windows). Không thấy trên macOS vì overlay scrollbar.
5. **Đường dẫn CSS tương đối sai** trong `demo.html` (`../action/button` thay vì `../../action/button`) làm nút không có style — `__errs` vẫn `[]`. Luôn chụp ảnh, đừng chỉ đọc lỗi.
6. Panel `max-height: 85vh` + `overflow:auto`: nội dung dài cuộn **trong** dialog, không đẩy footer ra ngoài màn hình.

## Không làm (cố ý)

- Không dùng `<dialog>` native: `showModal()` có sẵn top layer, nhưng không kiểm soát được animation đóng và khó style backdrop nhất quán giữa trình duyệt.
- Không kéo cả Radix/Base UI về: mục đích của repo này là hiểu hành vi, không phải thêm 40 KB dependency.
