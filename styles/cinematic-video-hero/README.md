# cinematic-video-hero

Một câu: hero phim toàn màn hình, chữ cream trên nền tối, UI gần như biến mất để footage và một từ khoá khổng lồ làm toàn bộ phần "graphic".
Tag: portfolio · fashion · editorial · bold · dark (section dưới sáng)
Dùng ở: chưa dùng — công thức rút từ MotionSites (Street Drop + 16 design mẫu)

## Nguyên liệu

- Màu: [`colors/vhs-cream-ink`](../../colors/vhs-cream-ink/) — nền tối, chữ cream, không accent
- Font: [`fonts/inter`](../../fonts/inter/) (variable, một family), display dùng weight 400–500 tracking âm
- Animation: [`animations/wrap-around-drag-wall`](../../animations/wrap-around-drag-wall/), [`animations/fade-up-reveal`](../../animations/fade-up-reveal/)
- Component: chưa có (nav pill + tag hover nằm trong demo của animation)
- Kỹ thuật nền: skill `cinematic-scroll-motion`

## Nguyên tắc

1. **Media là thiết kế, UI là phần chú thích.** Nav 12–17u, nhãn 10–14u, không card, không icon grid ở màn đầu. Nếu bỏ hết chữ mà trang vẫn đẹp thì đúng.
2. **Nền trang = mép của media.** `html,body { background: #0B0D10 }` là rule CSS đầu tiên. Video bắt đầu ở opacity 1 khi `loadeddata`, không fade từ đen → không flash.
3. **Một từ khoá khổng lồ đặt dưới, không đè lên mặt chủ thể.** Wordmark rộng 1364u ở đáy hero, hoặc đặt sau lưng chủ thể (ghost word). Muốn chữ và người không chạm nhau thì đẩy media (`object-position`, lift), đừng thu nhỏ chữ.
4. **Một chữ ký duy nhất trên mỗi trang.** Ở đây là scroll-scrub (cuộn = timeline phim) hoặc kéo wall vô hạn. Không thêm 4 hiệu ứng khác cạnh nó.
5. **Chữ trên footage không cần hộp.** Dùng `text-shadow` (`0 2px 18px rgb(0 0 0 / .42)`) + chọn footage có vùng trống, thay vì phủ 50% đen.
6. **Chuyển động có nhịp, không rải đều.** Nav → eyebrow → H1 → sub → CTA, cách nhau 0.1–0.2s, xong toàn bộ trong ~1.5s.
7. **Texture thay cho gradient.** Grain SVG 0.04–0.15 opacity (hoặc 0.5 với `overlay` blend) làm video và UI cùng một thế giới, đồng thời khử banding.

## Thang đo

| | Giá trị |
|---|---|
| Đơn vị | `u = 100vw / 1440`; mọi kích thước desktop là `max(<px tối thiểu>, n·u)` |
| Container | Nội dung 860–980px cho hero copy; lề ngang 48–64px desktop, 20–24px mobile |
| Type H1 | 72–96px desktop (`clamp`), line-height 0.9–1.05, tracking −0.02 đến −0.05em |
| Mega wordmark | 14–28vw, line-height 0.75–0.88, tracking −0.04 đến −0.08em |
| Nhãn | 10–13px, uppercase, tracking +0.15 đến +0.3em, opacity 40–60% |
| Bo góc | 999px nút; 24–40px card; nhà máy/thể thao có thể 6–7px |
| Đường kẻ | `max(1px, 1.5u)` |
| Easing | Vào: `cubic-bezier(0.16,1,0.3,1)`; đổi trạng thái: `cubic-bezier(0.4,0,0.2,1)`; scrub: spring `k=26, c=10` |
| Breakpoint | 375 · 768 · 1024 (tắt hover/scrub dưới 1024) · 1440 (artboard) |

## Nên / không nên

- Nên: 3–5 link nav, 1 CTA chính; nhãn nhỏ uppercase làm metadata (`01 / 05`, `Drop 001 — 2026`).
- Nên: `overflow-x: clip` ở root và `height: 100dvh` để mega type không tạo thanh cuộn ngang.
- Nên: giữ poster 1920×1080 preload; nếu video lỗi thì poster là phương án dự phòng.
- Không nên: gradient tím, glow orb, blob, radial-gradient làm "hình nền chính", bóng đổ dày.
- Không nên: animate `width/height/top`; chỉ `transform` + `opacity`.
- Không nên: chữ ink `#141515` trên nền ground `#0B0D10` — 1.06:1, không đọc được.
- Không nên: để trang trắng xoá trước khi video load; luôn có nền tối + poster.

## Ví dụ

- Spec gốc đầy đủ số liệu: skill `cinematic-scroll-motion` (phần Sources).
- Demo chạy được của kỹ thuật wall: [`animations/wrap-around-drag-wall/demo.html`](../../animations/wrap-around-drag-wall/demo.html).
