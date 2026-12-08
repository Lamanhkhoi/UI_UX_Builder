# UX foundations (NN/G) — heuristics, research methods, mapping

Nguồn: Nielsen Norman Group, 11 bài thuộc các topic *Psychology and UX · Research Methods · User Testing · Design Process · Web Usability*.
Bản quyền **© NN/G** → chỉ ghi chú + tự dựng lại công cụ, không copy hình/bảng gốc.
Ngày học: 2026-12-09

## Đã đọc (11 bài, ghi rõ bài nào dùng cho mục nào)

| # | Bài | Dùng cho |
|---|---|---|
| 1 | [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) | bộ tiêu chí review UI |
| 2 | [How to Conduct a Heuristic Evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/) | quy trình 3 bước |
| 3 | [When to Use Which UX Research Methods](https://www.nngroup.com/articles/which-ux-research-methods/) | chọn phương pháp (3 chiều) |
| 4 | [Usability Testing 101](https://www.nngroup.com/articles/usability-testing-101/) | cách chạy test |
| 5 | [User Interviews 101](https://www.nngroup.com/articles/user-interviews/) | phỏng vấn ≠ test |
| 6 | [Journey Mapping 101](https://www.nngroup.com/articles/journey-mapping-101/) | 5 phần tử journey map |
| 7 | [Empathy Mapping](https://www.nngroup.com/articles/empathy-mapping/) | 4 góc Says/Thinks/Does/Feels |
| 8 | [Design Thinking 101](https://www.nngroup.com/articles/design-thinking/) | 6 pha |
| 9 | [Service Blueprints: Definition](https://www.nngroup.com/articles/service-blueprints-definition/) | blueprint vs journey map |
| 10 | [Design Systems 101](https://www.nngroup.com/articles/design-systems-101/) | foundations/components/patterns + 3 kênh |
| 11 | [UX Research Cheat Sheet](https://www.nngroup.com/articles/ux-research-cheat-sheet/) | Discover/Explore/Test/Listen |

Không đọc được: `https://www.nngroup.com/articles/tabs-humble-yet-powerful/` → **404**. Video "6 Tips for Better Tabs" (5 phút) chưa có bài viết tương ứng đã tìm được — ghi "chưa đọc", không đoán nội dung.

## 1. 10 usability heuristics — tên và ý một dòng

| # | Heuristic | Ý cốt lõi | Câu hỏi kiểm |
|---|---|---|---|
| 1 | Visibility of system status | luôn cho biết hệ thống đang làm gì | Sau khi bấm, có phản hồi trong bao lâu? |
| 2 | Match system ↔ real world | dùng từ của người dùng, không dùng jargon nội bộ | Có từ nào phải tra nghĩa? |
| 3 | User control & freedom | luôn có "cửa thoát" rõ ràng | Undo/Cancel ở đâu? |
| 4 | Consistency & standards | cùng từ, cùng nghĩa; theo quy ước nền tảng | Cùng hành động có 2 tên khác nhau? |
| 5 | Error prevention | chặn lỗi trước, đừng chỉ báo lỗi | Có ràng buộc/default ngăn lỗi chưa? |
| 6 | Recognition rather than recall | hiện ra để nhận, đừng bắt nhớ | Thông tin cần dùng có đang hiển thị? |
| 7 | Flexibility & efficiency | phím tắt cho người quen, luồng rõ cho người mới | Có đường tắt? Có tuỳ biến? |
| 8 | Aesthetic & minimalist design | mỗi chi tiết thừa làm loãng chi tiết cần | Cái gì có thể bỏ mà không mất gì? |
| 9 | Help users recognize, diagnose, recover from errors | lỗi nói bằng tiếng người, chỉ đúng chỗ, gợi cách sửa | "Không hợp lệ" hay "thiếu phần sau dấu @"? |
| 10 | Help & documentation | trợ giúp đúng lúc, tìm được, từng bước cụ thể | Có phải mở tài liệu ngoài mới dùng được? |

Gốc lịch sử: Nielsen & Molich 1990, tinh chỉnh 1994 bằng phân tích nhân tố trên **249 usability problem**; tên/định nghĩa cập nhật 2020 nhưng **10 heuristic giữ nguyên từ 1994**.

## 2. Heuristic evaluation — quy trình 3 bước (bài #2)

1. **Chuẩn bị**: 3–5 người **đánh giá độc lập** (một người luôn bỏ sót); thu hẹp phạm vi — *một task, một khu vực, một nhóm người dùng, một thiết bị*; chọn cách ghi (workbook/bảng/whiteboard); **đừng cho xem kết quả của nhau** trước khi xong.
2. **Đánh giá độc lập**, timebox **1–2 giờ**: đi qua task **một lần để học hệ thống** (không đánh giá), rồi đi **lần hai** mới ghi vấn đề. Mỗi vấn đề ghi: heuristic nào, mô tả, gợi ý sửa.
3. **Hợp nhất**: gom vấn đề trùng (affinity), thảo luận: chỗ nào đồng ý/không, cái nào hại nhất, cái nào cần thêm dữ liệu, cái nào đưa vào usability test tới, sửa ngắn hạn/dài hạn.

**Điểm quan trọng nhất của bài**: *vi phạm heuristic không đồng nghĩa phải sửa*. Ví dụ chính họ đưa: hamburger menu vi phạm #6 (giấu lựa chọn) nhưng trên mobile đó là đánh đổi cần thiết. → Heuristic là **gợi ý**, không phải luật.

Và: heuristic evaluation **không thay thế** nghiên cứu người dùng — nhưng rẻ, làm sớm được, và là cách **luyện phản xạ UX** (làm trên sản phẩm mình không làm cũng có ích).

## 3. Chọn phương pháp nghiên cứu (bài #3, #11)

Ba chiều: **Attitudinal ↔ Behavioral** (nói vs làm) · **Qualitative ↔ Quantitative** · **Context** (natural / scripted / limited / decontextualized).

Quy tắc định hướng:
- **Qual** trả lời *tại sao* và *sửa thế nào*; **Quant** trả lời *bao nhiêu* và *ưu tiên cái nào*.
- Nếu **chỉ làm được một việc** với hệ thống đang có: **qualitative think-aloud usability testing** — bài #11 nói rõ đây là phương pháp hiệu quả nhất để cải thiện usability.
- Không có người dùng để test: phân tích **dữ liệu sẵn có** (support ticket, log tìm kiếm, FAQ, analytics).

Bản đồ 4 giai đoạn (bài #11):

| Giai đoạn | Phương pháp |
|---|---|
| **Discover** | field study · diary study · user interview · stakeholder interview · thu thập yêu cầu & ràng buộc |
| **Explore** | competitive analysis · design review · persona · task analysis · journey mapping · test prototype (clickable/giấy) · user story · card sorting |
| **Test** | qualitative usability testing (trực tiếp/từ xa) · benchmark · **accessibility evaluation** |
| **Listen** | survey · analytics · search-log · usability-bug review · FAQ review |

## 4. Usability test vs user interview (bài #4, #5)

| | **Usability test** | **User interview** |
|---|---|---|
| Mục đích | **đánh giá thiết kế** đang có | **sinh kiến thức mới** về người dùng |
| Loại dữ liệu | **behavioral** — quan sát làm | **attitudinal** — nghe kể |
| Có thiết kế? | **có** — người tham gia tương tác | **không** |
| Giai đoạn | *Test* | *Empathize / discovery* |

Thành phần một usability test: **facilitator · task · design · participant**. Task phải thật ("Máy in hiện 'Error 5200'. Tìm cách xoá lỗi."), không phải "bấm nút X". Facilitator phải tránh **câu hỏi dẫn dắt** — đây cũng là chỗ aesthetic-usability effect chen vào (xem `ui-ux-psychology`).

## 5. Mapping: 3 công cụ khác nhau, đừng trộn (bài #6, #7, #9)

| | Journey map | Empathy map | Service blueprint |
|---|---|---|---|
| Nhìn từ | **một** người dùng, một kịch bản | thái độ/suy nghĩ của người dùng (không theo thời gian) | **tổ chức** — cái gì chạy phía sau |
| Trục | thời gian (pha → hành động → cảm xúc) | 4 góc: Says / Thinks / Does / Feels | cùng journey + backstage (nhân sự, quy trình, hệ thống) |
| Dùng khi | cần thấy điểm gãy theo thời gian | cần thống nhất hiểu biết trong nhóm | nhiều phòng ban/touchpoint, cần tìm gốc vấn đề |
| Câu chốt | thêm *cảm xúc* vào timeline | "map ≠ persona", và ghi rõ **đâu là bằng chứng, đâu là giả định** | blueprint = phần 2 của journey map |

Journey map có 5 phần: actor · scenario+kỳ vọng · pha · actions/mindsets/emotions · opportunities. Empathy map dùng được cả khi **chưa có research**, miễn là **đánh dấu rõ chỗ nào là giả định**.

## 6. Design thinking 6 pha (bài #8) và design system (bài #10)

- **Design thinking**: 3 cụm — *understand* (empathize, define) · *explore* (ideate, prototype) · *materialize* (test, implement). Không phải công thức, là vòng lặp.
- **Design system**: **foundations** (style, token, guideline) → **components** (button, input, table…) → **patterns** (form validation, onboarding) — phân phối qua **3 kênh**: design assets (Figma), code library (versioned package/Storybook), documentation site. Bài này nói rõ: khi AI sinh UI nhanh, design system càng cần — để khối lượng lớn vẫn mạch lạc.

## Áp dụng vào repo

| Ý | Dùng ở |
|---|---|
| 10 heuristics + severity | công cụ `demo.html` (bảng review 10 mục, xuất markdown) |
| Quy trình 3 bước + 3–5 người độc lập | checklist khi review UI của nhóm/bạn cùng lớp |
| "Vi phạm ≠ phải sửa" | tránh review kiểu máy móc, mỗi issue phải nêu bối cảnh |
| Think-aloud test là ưu tiên #1 | khi có 5 người dùng thật, test trước khi sửa UI |
| Journey vs empathy vs blueprint | chọn đúng artifact, đừng vẽ blueprint cho một màn hình |
| Design system 3 kênh | repo này đã có foundations (colors/) + components/ nhưng **thiếu kênh phân phối** — xem `ui-component-library` §11 |

## Kiểm chứng

- 10 heuristic: dùng để review chính `components/gallery.html` (xem demo, phần "ví dụ đã chấm").
- Công cụ `demo.html`: chạy được, xuất markdown, lưu localStorage — **chưa có người dùng thật** để test công cụ, đây là công cụ cho người, không phải cho máy.
- Không kiểm chứng được: hiệu quả của heuristic evaluation (cần ≥ 3 người đánh giá độc lập thật).

## Câu hỏi còn mở

- Severity scale: NN/G dùng 0–4 (cosmetic → catastrophe) ở bài *Severity Ratings for Usability Problems* — **chưa đọc bài đó**, mới dùng thang 0–4 theo trí nhớ phổ biến → cần đọc để chắc định nghĩa từng bậc.
- "6 Tips for Better Tabs" (video) chưa xem.
