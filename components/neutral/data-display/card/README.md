# card

Khung nội dung dùng lại được — tĩnh, là link, hoặc flat.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | data-display |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/card.tsx` (MIT, commit `c666d3c`) — tự viết lại |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
<Card>                                  {/* div — tĩnh */}
<Card href="/cong-thuc/1">              {/* a — vào tab order */}
<Card onClick={open}>                    {/* button */}
<Card variant="flat">                    {/* không viền, nền subtle */}
  <CardMedia>…</CardMedia>               {/* aspect-ratio 16/9 */}
  <CardBody>
    <CardEyebrow>Bún · 25 phút</CardEyebrow>
    <CardTitle>Bún chả Hà Nội</CardTitle>
    <CardDesc>…</CardDesc>
  </CardBody>
  <CardFooter>…</CardFooter>
</Card>
```

## Số đo / hành vi đã kiểm

| Kiểm | Kết quả |
|---|---|
| Media | `aspect-ratio 16/9` → lưới không nhảy khi ảnh chưa tải |
| Tiêu đề dài | cắt 2 dòng (`-webkit-line-clamp`) — lưới đều chiều cao |
| Mô tả dài | cắt 3 dòng |
| Card link | render `<a>`, `tabIndex 0`, có `href` |
| Hover card bấm được | viền `rgb(113,113,122)` (`--border-strong`), `translate: 0 -2px` |
| Card tĩnh | **không** hover — không phải control, không được giả vờ |
| Lưới | `auto-fill minmax(min(100%, 240px), 1fr)` → 1 cột ở 375, 3 cột ở 1000, không cần media query |

## Pitfalls

1. **`onClick` trên `<div>` rồi tự thêm `tabIndex=0` + `onKeyDown`** là tự chế lại nút, và làm sai ngữ nghĩa (screen reader đọc "group" thay vì "button"). Component này tự đổi thẻ: có `href` → `<a>`, có `onClick` → `<button>`.
2. **Đổi `border-width` khi hover** làm lưới nhảy 1px mỗi lần rê chuột. Đổi **màu viền** + `translate` thay vì kích thước.
3. **Không cắt dòng** → mỗi card một chiều cao, lưới so le. Cắt 2/3 dòng và cho `title` đầy đủ ở tooltip/nơi khác.
4. **Ảnh không có `aspect-ratio`** → layout shift khi tải xong. Đây là lỗi CLS phổ biến nhất ở card.
