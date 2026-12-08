# badge

Style: token `neutral-ink`
Loại: data-display
Tag: base · neutral · both themes
Dùng ở: chưa dùng (bài học)

Ý tưởng từ **shadcn/ui** (MIT, commit `c666d3c`, `bases/radix/ui/badge.tsx`) — viết lại, thêm variant `success`/`danger` vì repo có token `--success` / `--danger`.

## Dùng khi / không dùng khi

- Dùng: trạng thái (Đã duyệt / Chờ duyệt / Cần sửa), phân loại (Món Việt), đếm nhỏ (30 phút).
- Dùng `dot` khi là trạng thái sống (đang hoạt động) — chấm chỉ có nghĩa khi trạng thái thay đổi.
- Không dùng: cho thứ bấm được → dùng `button size="xs"`.
- Không dùng: quá 3 badge trên một dòng — mắt hết phân biệt được đâu là trạng thái chính.
- Không dùng: thay cho chữ cần đọc (badge 12px, không phải nơi đặt câu).

## Biến thể

| `variant` | Da | Nghĩa |
|---|---|---|
| `default` | mực + chữ trắng | nhãn mạnh nhất — dùng ít |
| `secondary` | nền `--bg-subtle` | phân loại trung tính |
| `outline` | trong, viền `--border-strong` | siêu dữ liệu (thời gian, độ khó) |
| `success` | nền `--success` 14% | đã duyệt / đang tốt |
| `danger` | nền `--danger` 14% | bị từ chối / cần sửa |

`size="sm"` cho 11px. Pill radius 999px cố định — badge luôn tròn để mắt tách khỏi nút (8px).

## Trạng thái đã làm

- [x] default + 4 variant + 2 size
- [x] dot (chấm trạng thái) + icon 12px
- [x] trong danh sách (badge phải nhỏ hơn nội dung)
- [x] dark theme qua token
- [x] không hover/active — đúng vai trò (nếu có hover, người dùng sẽ tưởng bấm được)

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| 375 = 375, không tràn | 768 = 768 | 1280 = 1280 |

## Accessibility

- Semantic: `<span>` — **không** phải button, không nằm trong tab order (đúng: không bấm được).
- Không truyền thông tin chỉ bằng màu: mỗi trạng thái kèm **chữ** (Đã duyệt / Chờ duyệt). Ai mù màu vẫn đọc được.
- Contrast: `danger` #B42318 trên nền pha 14% = **6.57:1** (đo trên nền trắng); `success` #067647 = **5.69:1**.
- `prefers-reduced-motion`: tắt animation của chấm nếu sau này thêm pulse.

## Số đo đã đo

| Đo | Kết quả |
|---|---|
| Cao (md, có viền) | **22px** |
| Radius | 999px (pill) |
| Font | 12px / line-height 16px, tracking +0.01em (chữ nhỏ: không âm) |
| `size="sm"` | 11px / 15px, padding 1px 6px |
| 375/768/1280 | không tràn mốc nào |
