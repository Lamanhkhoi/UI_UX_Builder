# skeleton

Khung chờ khi dữ liệu chưa về. Shimmer 1.6s, tôn trọng `prefers-reduced-motion`.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | feedback |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/skeleton.tsx` (MIT, commit `c666d3c`) — tự viết lại |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
<Skeleton shape="text" />              {/* 12px */}
<Skeleton shape="title" width="80%" />  {/* 18px */}
<Skeleton shape="circle" width={36} />
<Skeleton shape="rect" height={56} />
<Skeleton shape="media" />              {/* 16/9 */}
<SkeletonLines lines={3} />             {/* dòng cuối 60% */}

<SkeletonRegion label="Đang tải công thức…">
  …bố cục skeleton…
</SkeletonRegion>
```

## Số đo / hành vi đã kiểm

| Kiểm | Kết quả |
|---|---|
| Khớp kích thước nội dung thật | đo trong demo: **327px → 327px, lệch 0px** khi dữ liệu về |
| Shimmer | 1.6s, gradient `--bg-subtle → --bg → --bg-subtle` (rất nhẹ, không thành hiệu ứng trình diễn) |
| `prefers-reduced-motion` | tắt shimmer, giữ khối tĩnh (vẫn truyền đạt "chưa có dữ liệu") |
| `aria-hidden` | mọi thanh skeleton — không có gì để đọc |
| `aria-busy` + `sr-only` | vùng bọc có `aria-busy="true"` + câu "Đang tải…" cho screen reader |
| Dòng cuối | 60% bề rộng — mắt đọc ra đoạn văn, không phải khối |

## Pitfalls

1. **Skeleton khác kích thước nội dung thật** là lỗi phổ biến nhất: skeleton 3 dòng 12px, nội dung thật 3 dòng 13px/1.5 → lệch vài px mỗi dòng, cả lưới nhảy khi dữ liệu về. Phải đo.
2. **Đặt `role="status"` cho từng thanh** → screen reader đọc "đang tải" 5 lần. Chỉ vùng bọc có `aria-busy` + 1 câu sr-only.
3. **Shimmer quá nhanh (< 1s)** gây nhấp nháy khó chịu; quá chậm (> 2s) trông như đứng yên, không biết app còn sống. 1.6s là điểm giữa.
4. **Skeleton cho danh sách dài** (20 dòng) làm trang nặng hơn nội dung thật. Chỉ render 3–5 dòng đầu.
