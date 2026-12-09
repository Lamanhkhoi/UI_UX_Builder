# UX foundations (NN/G) — heuristics, research, mapping

Ngày học: 2026-12-09
Đã thành: skill **`ux-heuristics`** + **`ux-research`**; công cụ chấm 10 heuristic (`demo.html`)
Note đầy đủ: `learn/notes/2026-12-09-ux-foundations/README.md`

## Nguồn (11 bài, © NN/G — chỉ ghi chú + tự dựng lại)

| Bài | Link |
|---|---|
| 10 Usability Heuristics | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| How to Conduct a Heuristic Evaluation | https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/ |
| When to Use Which UX Research Methods | https://www.nngroup.com/articles/which-ux-research-methods/ |
| Usability Testing 101 | https://www.nngroup.com/articles/usability-testing-101/ |
| User Interviews 101 | https://www.nngroup.com/articles/user-interviews/ |
| Journey Mapping 101 | https://www.nngroup.com/articles/journey-mapping-101/ |
| Empathy Mapping | https://www.nngroup.com/articles/empathy-mapping/ |
| Design Thinking 101 | https://www.nngroup.com/articles/design-thinking/ |
| Service Blueprints: Definition | https://www.nngroup.com/articles/service-blueprints-definition/ |
| Design Systems 101 | https://www.nngroup.com/articles/design-systems-101/ |
| UX Research Cheat Sheet | https://www.nngroup.com/articles/ux-research-cheat-sheet/ |

**Không đọc được**: `articles/tabs-humble-yet-powerful/` → **404**. Video "6 Tips for Better Tabs" (5 phút) chưa xem → ghi "chưa đọc", không đoán.

## Đã build

`learn/notes/2026-12-09-ux-foundations/demo.html` — công cụ heuristic review:

- 4 ô phạm vi (sản phẩm · task · nhóm người dùng · thiết bị) theo đúng bước "thu hẹp" của NN/G
- 10 thẻ heuristic, mỗi thẻ 5 mức severity (radio) + textarea vấn đề + textarea gợi ý sửa
- Thanh tổng hợp sticky: tổng issue · số nghiêm trọng (3–4) · mức nặng nhất
- Xuất markdown (bảng sắp theo severity) + tự copy clipboard + lưu localStorage

Đo: 10 thẻ, **50 radio**, chấm 2 issue → `severe: 2`, `max: Nghiêm trọng (4)`, markdown đúng định dạng, 375px **không tràn**.

## Lỗi tự gây khi làm công cụ (2 cái, đã sửa)

1. **Ngày xuất theo UTC** — `new Date().toISOString()` ở VN sau 17:00 cho ngày hôm trước. Sửa: trừ `getTimezoneOffset()`. Đo lại: `- Ngày: 2026-12-09` (đúng giờ máy).
2. **Thanh summary sticky che textarea cuối** — `padding-bottom` 80px không đủ cho thanh cao ~110px. Sửa: 160px.

## Audit tối ưu (theo yêu cầu "sửa lỗi xong tối ưu")

| Kiểm | Kết quả |
|---|---|
| 5 lỗi phiên trước (hidden/menu, close-on-scroll, opacity field, code blob + drag-wall, preview trùng) | đã sửa; verify **26/26 × 3 engine** (Chromium, Firefox, WebKit) |
| demo mới (công cụ heuristic review) | 26/26 cả 3 engine — không lỗi console, không tràn 3 mốc, axe WCAG 2.1 AA sạch |
| `transition` dài hơn 250ms (ngoài shimmer) | **0** |
| `!important` | chỉ trong `prefers-reduced-motion` (cần đè animation) — hợp lý |
| hex hardcode ngoài `var()` | 9, **tất cả** trong `feature-accordion` — là ngoại lệ có chủ đích ("tờ giấy" luôn sáng trên nền thẻ màu), đã có comment; không sửa để không mất ý đồ |
| CSS lớn nhất | `stepper-form` 13.3 KB — chấp nhận được cho 1 component nhiều trạng thái |
| `will-change` | 1 chỗ (`clip-path` của navbar) — đúng chỗ |

## Chưa kiểm chứng

- Chưa có **3–5 người đánh giá độc lập** thật để chạy quy trình đầy đủ (đây là công cụ cho người).
- Severity 0–4 dùng theo hiểu biết phổ biến; bài gốc *Severity Ratings for Usability Problems* của NN/G **chưa đọc**.
