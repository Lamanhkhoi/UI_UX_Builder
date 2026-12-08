# option-grid

Style: [`styles/corporate-b2b-navy`](../../../../styles/corporate-b2b-navy/)
Loại: form (chọn một trong nhiều)
Tag: b2b · trust · light · balanced
Dùng ở: chưa dùng — ứng viên cho form đăng công thức, chọn danh mục / chế độ nấu ở Green Bowl

Nguồn ý tưởng: `Kedhareswer/platform-prompt-alchemy-lab` (`DomainSelector.tsx` — 24 lựa chọn trong `<Select>`, `EmotionalToneSelector.tsx` — 8 lựa chọn trong `<Select>`; MIT, commit `c97e771`). Đây là **bản sửa**: cùng dữ liệu, đổi cơ chế chọn. Đọc thêm `interactive-periodic-table` (`periodic-table.tsx`, MIT `03cfad3`) cho phần lọc + trạng thái rỗng.

## Dùng khi / không dùng khi

- Dùng: **6–12 lựa chọn** có icon/mô tả, và việc chọn là bước quan trọng (người dùng cần đọc mô tả mới chọn đúng).
- Dùng: cần người dùng so sánh nhanh các phương án (mood, gói dịch vụ, mức độ).
- Dùng: 13–30 lựa chọn → grid + ô tìm kiếm (phần thứ hai của demo).
- Không dùng: 2–5 lựa chọn → dùng chip/segmented control, grid thẻ chỉ tốn chỗ.
- Không dùng: hơn ~30 lựa chọn, hoặc lựa chọn không có mô tả → combobox có search (giống `cmdk`), vì grid sẽ dài vô tận.
- Không dùng: khi mỗi lựa chọn cần xem chi tiết (ảnh lớn, giá, tính năng) → dùng danh sách/card lớn, không phải ô chọn.

## Số liệu đo thật (1280px, 2026-12-08)

| Cách | Lựa chọn nhìn thấy cùng lúc | Chiều cao |
|---|---|---|
| `<select>` đóng | **1/8** (7 cái phải bấm mới thấy) | 44px |
| Grid thẻ 8 mục | **8/8** | 326px |

Đánh đổi rõ ràng: grid chiếm **+282px** chiều cao để đổi lấy việc không phải mở/đóng và đọc được mô tả. Chỉ đáng khi lựa chọn quan trọng; ở form phụ thì dropdown vẫn đúng.

## Biến thể (bản HTML)

| Biến | Ghi chú |
|---|---|
| Không icon | truyền key không có trong bảng icon → `card()` bỏ hẳn `<svg>` (không hiện icon rỗng) |
| Có tìm kiếm | thêm `.search` + đếm `n/N danh mục khớp "…"` + trạng thái `no-result` |
| Disabled | `input:disabled + .opt__box { opacity: .5; cursor: not-allowed }` |

## Trạng thái đã làm

- [x] default
- [x] hover — viền sang `--color-steel`, không đổi kích thước
- [x] focus-visible — outline 2px lime-deep, offset 2px (thấy rõ bằng bàn phím)
- [x] active — dùng `:active` mặc định của trình duyệt (không thêm scale, tránh nhảy)
- [x] selected — viền 2px navy + nền `--bg-subtle` + dấu tick (không chỉ đổi màu)
- [x] disabled
- [x] empty — “Không có danh mục nào khớp “…”” + gợi ý
- [x] nội dung dài — mô tả dài tự xuống dòng, thẻ cao lên; thẻ checked giữ nguyên tổng kích thước nhờ bù `padding: 11px` khi `border-width` tăng lên 2px

## Responsive

| 375px | 768px | 1280px |
|---|---|---|
| 1–2 thẻ/hàng (`minmax(150px,1fr)`), so sánh xếp dọc | 3–4 thẻ/hàng | 2 cột so sánh + grid 4 cột cho danh mục |

## Accessibility

- Semantic: `<fieldset>` + `<legend>` cho nhóm, `<input type="radio">` **thật** (ẩn bằng `opacity:0` + 1px, không `display:none`) → screen reader đọc đúng radio group và trạng thái chọn.
- Bàn phím: mũi tên trái/phải/di chuyển giữa các radio là hành vi gốc của trình duyệt — không cần viết JS. Tab vào nhóm một lần, sau đó dùng mũi tên.
- Không dựa vào màu: trạng thái chọn có **viền đậm + nền + tick**, đủ 3 tín hiệu.
- Contrast: viền `--border` chỉ để phân tách (đồ hoạ phụ); chữ 13–14px đạt AA với `--text` navy.
- `prefers-reduced-motion`: bỏ transition 150ms.
- Ô tìm kiếm có `<label class="sr-only">`, đếm kết quả dùng `role="status"` để báo cho screen reader.

## Lỗi của bản gốc đã sửa

1. **Giấu 8–24 lựa chọn trong một dropdown.** `SelectItem` của Radix không wrap mô tả dài → dòng mô tả bị cắt; người dùng phải mở dropdown, quét mắt qua 24 dòng không thấy trước, rồi chọn. Đổi sang grid: thấy hết, đọc được mô tả.
2. **Icon + mô tả trong `SelectItem` làm dòng cao không đều**, và một số browser cắt `description` bằng ellipsis. Grid cho phép mỗi thẻ tự do chiều cao.
3. **Không có nhóm/tìm kiếm cho 24 mục.** Bản gốc chia nhóm bằng `<div>` label thủ công trong `SelectContent` — không keyboard-friendly. Bản này: tìm kiếm + đếm kết quả + `role="status"`.
