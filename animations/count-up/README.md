# count-up

Gọi khác: number ticker, animated counter, odometer (biến thể lăn từng chữ số)
Mô tả một câu: con số chạy từ 0 lên giá trị thật khi người xem cuộn tới, chạy một lần.
Dùng khi: dải số liệu bằng chứng ("27+ năm", "500 nhà máy").
Không dùng khi: số thay đổi theo dữ liệu thật thời gian thực; bảng nhiều số (gây rối mắt).

## Thông số

| | Giá trị |
|---|---|
| Thời lượng | 1.4s |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)`: nhanh lúc đầu, chậm dần về cuối |
| Kích hoạt | khi số vào viewport |
| Lặp | một lần |
| Font | `font-variant-numeric: tabular-nums` để số không làm chữ bên cạnh nhảy |

## Reduced motion

Hiện ngay giá trị cuối.

## Accessibility

Screen reader phải đọc giá trị cuối, không đọc từng bước: số đang chạy để `aria-hidden="true"`, giá trị cuối đặt trong một thẻ `.sr-only` bên cạnh (xem demo). Không dựa vào `aria-label` trên thẻ `<b>`, vì nhiều screen reader bỏ qua `aria-label` trên phần tử không tương tác.

## Lỗi đã gặp

- **Số âm lúc mới chạy (-2, -1).** Nguyên nhân: lấy mốc bằng `performance.now()` khi gọi hàm, trong khi timestamp `rAF` truyền vào là thời điểm **bắt đầu frame**, có thể sớm hơn mốc → `t` âm. Cách sửa: lấy mốc từ chính frame đầu tiên (`if (start === null) start = now`) và kẹp `t` trong `[0, 1]`.
- **Tab bị ẩn thì số đứng yên.** Trình duyệt tạm dừng `requestAnimationFrame` khi tab không hiển thị. Không phải lỗi; khi test tự động phải đưa tab lên foreground trước.

## Code

- JS thuần: [`demo.html`](demo.html)
- React: portfolio Prisca `src/components/motion/CountUp.jsx` dùng `animate()` + `useInView()` + `useReducedMotion()` của `motion/react`.

## Dùng ở

- Portfolio học thuật Prisca Vo
