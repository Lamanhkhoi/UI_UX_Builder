---
name: ux-heuristics
description: "Use when reviewing UI against usability heuristics."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UX, Heuristics, Review, Usability]
    related_skills: [ui-ux-psychology, ui-visual-design, ui-anti-slop]
---

# Heuristic review

Cách review một giao diện bằng 10 usability heuristic của Nielsen — có quy trình, có thang
điểm, và có công cụ chạy được. Nguồn: NN/G *10 Usability Heuristics* + *How to Conduct a
Heuristic Evaluation* (© NN/G, chỉ ghi chú + tự dựng lại công cụ).

## When to Use

- Review UI của nhóm / của bạn cùng lớp / của chính mình trước khi demo.
- Có ít thời gian, chưa có người dùng thật để test.
- Cần một danh sách vấn đề có thứ tự ưu tiên, không phải cảm nhận "trông chưa ổn".
- Luyện phản xạ UX: chấm cả những sản phẩm mình không làm.

## 1. Mười heuristic (dùng đúng tên này khi ghi issue)

| # | Heuristic | Câu hỏi kiểm |
|---|---|---|
| 1 | Visibility of system status | sau thao tác, có phản hồi trong bao lâu? |
| 2 | Match system ↔ real world | có từ nào là jargon nội bộ? |
| 3 | User control & freedom | Undo/Cancel ở đâu? |
| 4 | Consistency & standards | cùng hành động có 2 tên/2 kiểu? |
| 5 | Error prevention | có ràng buộc/default chặn lỗi? |
| 6 | Recognition rather than recall | thông tin cần dùng có hiện ra? |
| 7 | Flexibility & efficiency | người quen có đường tắt? |
| 8 | Aesthetic & minimalist design | chi tiết nào bỏ được mà không mất gì? |
| 9 | Errors: recognize/diagnose/recover | lỗi nói đúng chỗ sai + cách sửa? |
| 10 | Help & documentation | có phải mở trang khác mới dùng được? |

Gốc: Nielsen & Molich 1990, tinh chỉnh 1994 trên **249 usability problem**; tên cập nhật 2020
nhưng bộ 10 giữ nguyên từ 1994.

## 2. Quy trình 3 bước

1. **Chuẩn bị**: **3–5 người đánh giá độc lập** (một người luôn bỏ sót). Thu hẹp phạm vi:
   *một task · một khu vực · một nhóm người dùng · một thiết bị*. Không cho xem kết quả của nhau
   trước khi chấm xong.
2. **Chấm độc lập**, timebox **1–2 giờ**: đi qua task **một lần để học hệ thống** (không chấm),
   rồi đi **lần hai** mới ghi. Mỗi issue: heuristic số mấy · mô tả quan sát được · gợi ý sửa · severity.
3. **Hợp nhất**: gom issue trùng, thảo luận cái nào hại nhất, cái nào cần thêm dữ liệu, cái nào
   đưa vào usability test tới, sửa ngắn/dài hạn.

## 3. Severity 0–4

| Bậc | Nghĩa |
|---|---|
| 0 | Không phải vấn đề |
| 1 | Cosmetic — chỉ cần sửa nếu có thời gian |
| 2 | Minor — gây chậm, không chặn |
| 3 | Major — chặn hoàn thành task, có cách vòng |
| 4 | Catastrophe — không hoàn thành được / mất dữ liệu |

Chấm severity **theo tần suất + tác động + khả năng gây hại**, không theo "trông khó chịu".

## 4. Công cụ có sẵn trong repo

`learn/notes/2026-12-09-ux-foundations/demo.html` — bảng chấm 10 heuristic:

- 4 ô phạm vi (sản phẩm, task, nhóm người dùng, thiết bị)
- 10 thẻ, mỗi thẻ: 5 mức severity (radio) + textarea vấn đề + textarea gợi ý sửa
- tổng hợp số issue, số nghiêm trọng (3–4), mức nặng nhất
- **xuất markdown** (bảng sắp theo severity) + tự copy clipboard, lưu localStorage

Đã đo: 10 thẻ, 50 radio, chấm 2 issue → `severe: 2`, `max: Nghiêm trọng (4)`, markdown đúng, 375px không tràn.

## Pitfalls

- **Vi phạm heuristic ≠ phải sửa.** NN/G ví dụ chính: hamburger menu vi phạm #6 nhưng trên
  mobile là đánh đổi cần thiết vì thiếu chỗ. Mỗi issue phải kèm bối cảnh + đánh đổi, nếu không
  review biến thành danh sách bắt lỗi.
- **Chấm một mình rồi coi là đủ.** Cần 3–5 người độc lập; một người là "ý kiến", không phải"đánh giá".
- **Chấm mà không đi task.** Nhìn màn hình tĩnh thì heuristic #1 (phản hồi) và #9 (lỗi)
  gần như không thấy — phải bấm, phải sai, phải chờ.
- **Để mọi người xem chung bảng khi đang chấm** → mất tính độc lập, kết quả trùng nhau và
  bỏ sót đúng những chỗ lẽ ra người khác thấy.
- **Ghi issue kiểu "UX chưa tốt"** — không sửa được. Phải: hành động cụ thể → điều xảy ra → điều nên xảy ra.
- **Heuristic evaluation không thay người dùng thật.** Nếu chỉ làm được một việc với hệ thống
  đang có, NN/G khuyên **qualitative think-aloud usability testing** (xem skill `ux-research`).

## Nguồn

- NN/G *10 Usability Heuristics for User Interface Design* —
  https://www.nngroup.com/articles/ten-usability-heuristics/
- NN/G *How to Conduct a Heuristic Evaluation* —
  https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/
- Nielsen, J. (1994a). *Enhancing the explanatory power of usability heuristics*. CHI '94.
