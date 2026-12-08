# wrap-around-drag-wall

Gọi khác: infinite drag grid, draggable archive wall, kéo vô hạn có quán tính
Mô tả một câu: kéo ngang thì cả hàng chạy, kéo dọc thì cả cột chạy, không có điểm dừng ở hai đầu, thả tay thì trôi thêm rồi dừng đúng ô.
Dùng khi: wall ảnh sản phẩm/portfolio nhiều hơn màn hình, muốn người xem "nghịch" thay vì bấm next/prev.
Không dùng khi: dưới 6 mục (carousel thường đủ), hoặc nội dung cần đọc kỹ từng ô (drag làm mất dấu đọc).

## Thông số

| | Giá trị |
|---|---|
| Đơn vị dịch chuyển | **pitch** (một bước cột/ô), không phải px — resize không làm lệch |
| Ngưỡng khoá trục | 6px: `|dx| > |dy|` thì kéo hàng, ngược lại kéo cột |
| Spring khi đang kéo | `k=300, c=34.6` (bám tay) |
| Spring khi thả | `k=90, c=18` (trôi rồi dừng) |
| Vận tốc | lấy từ **100ms cuối**, cap **14 pitch/s** |
| Quán tính | `target = round(vị_trí + v × 0.22s)`, làm tròn về pitch nguyên |
| Bước tích phân | cố định **1/240s**, `dt` cap 0.25s |
| Motion blur | `radius = speed_px_per_s / 230`, cap **8px**, tắt dưới **0.6** |
| Hướng blur | hàng blur ngang, cột blur dọc (blur 2 chiều bị đọc thành lag) |
| Touch | chỉ bắt kéo **ngang**; vuốt dọc phải để trang cuộn |

## Cơ chế wrap

Mỗi ô có **9 bản render** (3×3), đặt ở `x`, `x ± W` và `y`, `y ± H`. Bản nào rơi ra ngoài khung thì `display:none`. Nhờ vậy khi một ô rời mép phải, bản clone của nó đã ở sẵn mép trái — không có khoảng trống, không có cú "pop".

Cách rẻ hơn (chỉ demo được, không dùng thật): dùng `mod()` để tính vị trí. Nhưng khi ô vượt biên nó nhảy sang đầu kia ngay lập tức, mắt thấy giật. Clone là thứ làm nó liền.

## Reduced motion

Không spring: thả tay là nhảy thẳng tới ô đích, tắt blur. Kéo vẫn được (đó là thao tác của người dùng, không phải animation tự chạy).

## Accessibility

- Ô là phần tử focus được, `ArrowLeft/Right` dịch hàng, `ArrowUp/Down` dịch cột.
- Vùng kéo có `aria-label` mô tả ("Tường ảnh kéo được, 3 hàng 6 cột").
- `touch-action: pan-y` để trình duyệt vẫn cuộn dọc trang.

## Code

- JS thuần: [`demo.html`](demo.html) — 162 node, 40 node hiển thị, đo thật bằng browser: kéo 264px → target 3 pitch, transform 0.46 → 27.3 → 346px theo spring, blur về `0 0` khi dừng.
- React: giữ nguyên vòng lặp `requestAnimationFrame` ngoài React, chỉ `useRef` cho state vị trí; đừng `setState` mỗi frame (60 re-render/s).

## Lỗi đã gặp

- **Đếm node hiển thị bằng `[data-hidden="0"]` ra 0.** Nguyên nhân: node hiển thị lần đầu chưa có attribute nên nhánh "set về 0" không chạy. Sửa: dùng `classList.toggle('off')` thay vì dataset — vừa đúng vừa dễ query.
- **Spring đứng im khi test tự động.** `requestAnimationFrame` bị throttle còn ~1/s khi tab không foreground. Không phải lỗi code; khi test phải `cdp('Page.bringToFront')` + `Emulation.setFocusEmulationEnabled` rồi mới đo (đo được 45 fps).
- **`setPointerCapture` throw với PointerEvent tổng hợp.** Bọc `try/catch` để test bằng event giả được.
