# fade-up-reveal

Gọi khác: scroll reveal, fade-in-up, reveal on scroll
Mô tả một câu: nội dung mờ dần hiện ra và nhích lên khoảng 18px khi cuộn tới, chỉ chạy một lần.
Dùng khi: section, card, đoạn văn xuất hiện lần đầu trong màn hình.
Không dùng khi: nội dung ở màn hình đầu tiên (hero), vì người xem phải chờ mới đọc được; nội dung quan trọng cho SEO hoặc in ấn.

## Thông số

| | Giá trị |
|---|---|
| Thời lượng | 600ms |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Dịch chuyển | `translateY(18px)` → `0` |
| Kích hoạt | scroll, khi phần tử vào viewport (lề dưới −8%) |
| Lặp | một lần |
| Stagger (nếu nhiều phần tử) | trễ 60ms mỗi phần tử |

## Reduced motion

Hiện ngay, không dịch chuyển, không fade.

## Code

- CSS + IntersectionObserver: [`demo.html`](demo.html)
- React (`motion/react`), lấy từ portfolio Prisca (`src/components/motion/Reveal.jsx`):

```jsx
import { motion } from 'motion/react'
const EASE = [0.22, 1, 0.36, 1]

export default function Reveal({ delay = 0, y = 18, children, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
```

`motion/react` tự bỏ chuyển động khi bọc app bằng `<MotionConfig reducedMotion="user">`.

## Dùng ở

- Portfolio học thuật Prisca Vo
