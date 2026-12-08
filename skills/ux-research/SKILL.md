---
name: ux-research
description: "Use when planning user research or interviews."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UX, Research, Testing, Interviews, Mapping]
    related_skills: [ux-heuristics, ui-ux-psychology]
---

# UX research

Chọn đúng phương pháp, và đừng trộn usability test với user interview. Nguồn: NN/G —
*When to Use Which UX Research Methods*, *Usability Testing 101*, *User Interviews 101*,
*UX Research Cheat Sheet*, *Journey Mapping 101*, *Empathy Mapping*, *Design Thinking 101*,
*Service Blueprints*, *Design Systems 101* (© NN/G, ghi chú + viết lại).

## When to Use

- Cần quyết định: phỏng vấn, test, hay chỉ ngồi chấm heuristic?
- Sắp nói chuyện với người dùng thật (bạn cùng lớp, người thân) và không muốn dẫn dắt họ.
- Cần vẽ journey map / empathy map / blueprint mà không trộn ba thứ vào nhau.
- Đang làm đồ án và phải giải trình "đã nghiên cứu người dùng thế nào".

## 1. Chọn phương pháp

Ba chiều: **Attitudinal ↔ Behavioral** (nói vs làm) · **Qualitative ↔ Quantitative** ·
**Context** (natural / scripted / limited / decontextualized).

- **Qual** trả lời *tại sao* và *sửa thế nào*; **Quant** trả lời *bao nhiêu* và *ưu tiên cái nào*.
- **Nếu chỉ làm được MỘT việc** với hệ thống đang có: **qualitative think-aloud usability testing**
  — NN/G gọi đây là phương pháp hiệu quả nhất để cải thiện usability.
- Không có người dùng: phân tích dữ liệu sẵn có (support ticket, search log, FAQ, analytics).

| Giai đoạn | Phương pháp |
|---|---|
| **Discover** | field study · diary study · user interview · stakeholder interview · yêu cầu & ràng buộc |
| **Explore** | competitive analysis · design review · persona · task analysis · journey mapping · test prototype · user story · card sorting |
| **Test** | qualitative usability testing · benchmark · **accessibility evaluation** |
| **Listen** | survey · analytics · search-log · usability-bug review · FAQ review |

## 2. Usability test ≠ user interview

| | **Usability test** | **User interview** |
|---|---|---|
| Mục đích | đánh giá **thiết kế** | **sinh kiến thức** về người dùng |
| Dữ liệu | **behavioral** (quan sát) | **attitudinal** (nghe kể) |
| Có thiết kế? | **có** — người tham gia tương tác | **không** |
| Giai đoạn | *Test* | *Empathize / discovery* |

**Usability test** có 4 thành phần: facilitator · **task** · design · participant.
Task phải là việc thật: *"Máy in hiện 'Error 5200'. Tìm cách xoá lỗi."* — không phải "bấm nút X".
Facilitator phải tránh câu hỏi dẫn dắt (và cẩn thận aesthetic-usability effect — xem `ui-ux-psychology`).

## 3. Ba loại map — đừng trộn

| | Journey map | Empathy map | Service blueprint |
|---|---|---|---|
| Nhìn từ | **một** người dùng, một kịch bản | thái độ/suy nghĩ (không theo thời gian) | **tổ chức** (backstage) |
| Cấu trúc | pha → actions/mindsets/emotions → opportunities | 4 góc: **Says / Thinks / Does / Feels** | journey + nhân sự, quy trình, hệ thống |
| Khi dùng | thấy điểm gãy theo thời gian | thống nhất hiểu biết trong nhóm | nhiều phòng ban/touchpoint, tìm gốc vấn đề |

- Journey map 5 phần: **actor · scenario + kỳ vọng · pha · actions/mindsets/emotions · opportunities**.
  Đường cảm xúc là thứ biến timeline thành câu chuyện.
- Empathy map dùng được cả khi chưa có research — miễn **đánh dấu rõ đâu là bằng chứng, đâu là giả định**.
- Blueprint = "phần 2" của journey map; cùng journey nhưng thêm cái chạy phía sau.

## 4. Design thinking 6 pha (để biết mình đang ở đâu)

**understand** (empathize → define) · **explore** (ideate → prototype) · **materialize** (test → implement).
Không phải công thức tuần tự, là vòng lặp.

## 5. Design system — 3 kênh, không chỉ component

**foundations** (style, token, guideline) → **components** (button, input, table…) → **patterns**
(validation, onboarding). Phân phối qua **3 kênh**: design assets (Figma) · code library (package
versioned / Storybook) · documentation site.

Repo này có foundations (`colors/`) + components nhưng **chưa có kênh phân phối** — đó là lý do
`gallery.html` quan trọng, và là lý do skill `ui-component-library` §11 bàn về registry.
Khi AI sinh UI nhanh, design system càng cần để khối lượng lớn vẫn mạch lạc.

## Pitfalls

- **Gọi usability test là "phỏng vấn người dùng".** Hai phương pháp khác nhau về mục đích,
  dữ liệu và thiết kế. Gọi sai thì thiết kế sai (không có màn hình để test, hoặc dẫn dắt người dùng).
- **Task test kiểu "bấm vào nút Cài đặt".** Đó là hướng dẫn thao tác, không phải task; nó nói
  trước đáp án và không đo được gì.
- **Hỏi "bạn có thích không"** trong usability test → đo gu, không đo usability. Hỏi "cái gì khó".
- **Vẽ blueprint khi chỉ có một màn hình.** Blueprint cần nhiều touchpoint + backstage; dùng
  journey map hoặc user flow mới đúng.
- **Empathy map toàn giả định mà không đánh dấu.** Khi trình bày với giảng viên/khách, giả định
  bị đọc như dữ liệu — sai lệch ngay từ gốc.
- **Chỉ dùng một phương pháp quen tay** (thường là survey). NN/G: gần như dự án nào cũng lợi khi
  dùng nhiều hơn một phương pháp và ghép insight.

## Nguồn

- https://www.nngroup.com/articles/which-ux-research-methods/
- https://www.nngroup.com/articles/usability-testing-101/
- https://www.nngroup.com/articles/user-interviews/
- https://www.nngroup.com/articles/ux-research-cheat-sheet/
- https://www.nngroup.com/articles/journey-mapping-101/
- https://www.nngroup.com/articles/empathy-mapping/
- https://www.nngroup.com/articles/design-thinking/
- https://www.nngroup.com/articles/service-blueprints-definition/
- https://www.nngroup.com/articles/design-systems-101/
