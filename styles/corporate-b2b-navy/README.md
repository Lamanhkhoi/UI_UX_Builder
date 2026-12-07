# corporate-b2b-navy

Một câu: website doanh nghiệp B2B đáng tin — nền trắng thoáng, navy làm chủ đạo, lime chỉ xuất hiện ở chỗ người xem cần bấm hoặc cần nhớ.
Tag: b2b · corporate · trust · light (có section tối) · balanced
Dùng ở: projects/phtso (đang thiết kế)

## Nguyên liệu

- Màu: [`colors/navy-lime-white`](../../colors/navy-lime-white/)
- Font: [`fonts/be-vietnam-pro`](../../fonts/be-vietnam-pro/)
- Animation: [`animations/fade-up-reveal`](../../animations/fade-up-reveal/), [`animations/count-up`](../../animations/count-up/)

## Nguyên tắc

1. **Lime là tín hiệu, không phải trang trí.** Chỉ dùng cho CTA, mục đang chọn, con số quan trọng. Dùng lime ở mọi chỗ thì người xem không còn biết bấm vào đâu.
2. **Navy cho những khối cần trọng lượng:** hero, dải số liệu, CTA cuối trang, footer. Một trang dài xen 1–2 section navy để chia nhịp; nhiều hơn sẽ nặng.
3. **Bằng chứng trước lời hứa.** Mỗi lời khẳng định đi kèm con số, logo khách hàng, chứng chỉ hoặc quy trình. Khách B2B mua sự tin cậy, không mua cảm xúc.
4. **Mỗi section kết thúc bằng một lối đi tiếp** (link sang trang chi tiết hoặc section liên quan), để nội dung có tính liên kết.
5. **Chuyển động tiết chế:** fade nhẹ khi cuộn, đếm số một lần. Không parallax, không hiệu ứng che nội dung.

## Thang đo

| | Giá trị |
|---|---|
| Container | 1200px, padding ngang 24px (mobile 16px) |
| Spacing | thang 4px: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 |
| Khoảng cách giữa section | 72px desktop · 48px mobile |
| Bo góc | 8px nút/ô nhập · 12–14px card · 999px chip |
| Đổ bóng | viền 1px `--border` là chính; chỉ menu/modal có bóng `0 30px 80px rgb(6 21 33 / .22)` |
| Breakpoint | 375 · 768 · 1280 |
| Cỡ nút | cao 44–46px (đủ vùng chạm) |

## Nên / không nên

- Nên: một CTA chính mỗi màn hình; CTA phụ dùng nút viền.
- Nên: ảnh sản phẩm/nhà máy thật. Ảnh stock chỉ dùng trong mockup và phải ghi chú.
- Không nên: gradient tím, card bóng đổ dày, emoji thay icon.
- Không nên: lime làm chữ trên nền trắng (1.90:1).

## Ví dụ

- `projects/phtso/private/01-discovery/figma-png/` (12 khung wireframe, gitignored khi repo còn public)
