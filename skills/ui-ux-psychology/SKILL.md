---
name: ui-ux-psychology
description: "Use when judging usability or running user tests."
version: 1.0.0
author: hermes-uiuxbuilder
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [UX, Psychology, Research, Usability]
    related_skills: [ui-visual-design, ui-anti-slop, design-reference-corpus]
---

# UX psychology

Tâm lý học giải thích **tại sao** người dùng phản ứng như họ phản ứng — dùng để đọc đúng kết quả
research và để không tự lừa mình. Hiện có: aesthetic-usability effect (NN/G, article + video
2021-10-22; nghiên cứu gốc Kurosu & Kashimura, CHI '95).

## When to Use

- Review UI cho người khác và sắp kết luận "trông ổn nên chắc dùng được".
- Thiết kế kịch bản hỏi người dùng / phỏng vấn nhanh 5 phút.
- Đọc kết quả usability test: người dùng khen màu sắc nhưng fail task.
- Ưu tiên giữa "làm đẹp thêm" và "sửa luồng".

## 1. Aesthetic-usability effect

> Người dùng có xu hướng coi sản phẩm **đẹp là dễ dùng hơn** — kể cả khi nó không hiệu quả hay
> nhanh hơn.

Bằng chứng gốc: Kurosu & Kashimura (Hitachi Design Center, CHI '95) cho **252 người** chấm
**26 biến thể** UI máy ATM. Tương quan *đẹp ↔ cảm nhận dễ dùng* **mạnh hơn** *đẹp ↔ dễ dùng thật*.
Nói cách khác: **điểm thẩm mỹ dự báo điểm "dễ dùng" tốt hơn chính hiệu năng đo được**.

Hệ quả thực dụng: nếu chỉ quan tâm usability thì **vẫn phải làm cho nó đẹp** — phản ứng cảm xúc
tích cực làm người dùng tha thứ lỗi nhỏ và chịu ở lại lâu hơn. Đẹp là **yêu cầu chức năng**,
không phải lớp trang trí thêm sau.

## 2. Nó có giới hạn — và giới hạn đến rất nhanh

Đẹp không cứu được lỗi lớn. Ví dụ Arcadis (NN/G): ảnh nền lớn được khen *"beautiful, colorful"*,
nhưng sau vài task khó thì cùng ảnh đó thành *"annoying the second time"*. Cùng pixel, khác ngữ cảnh.

Bản video còn cụ thể hơn: đội ship redesign *"looked great"* nhưng **doanh số giảm và ticket hỗ trợ
tăng**, vì thông tin quan trọng bị *"tucked out of the way because they interfered with the
aesthetics"* — bị giấu đi **vì nó làm hỏng bố cục đẹp**. Đó không phải lỗi gu, mà là lỗi **thứ tự làm việc**.

## 3. Cái bẫy trong usability test (phần quan trọng nhất)

Khi mục tiêu là **tìm lỗi**, hiệu ứng này là kẻ thù: nó che lỗi đúng lúc cần thấy.
Ví dụ Fitbit (NN/G): người dùng gặp lỗi điều hướng nghiêm trọng, task xong nhưng chật vật —
rồi chấm **ease of use rất cao**, lý do là *"the colors… like the ocean, it's calm"*.

Nghe một lời khen lạc chỗ sau khi fail task → có **3 khả năng**, đừng vội kết luận:
1. Người dùng thấy áp lực phải nói gì đó (khen giao diện là dễ nhất).
2. Người dùng muốn làm hài lòng người điều phối.
3. Chính là aesthetic-usability effect đang che lỗi.

Cách xử lý:

| Việc | Cụ thể |
|---|---|
| Nhìn làm > nghe nói | Ghi lại họ **bấm sai chỗ nào**, không chỉ chép lời khen |
| Giảm áp lực nói | Trấn an là im lặng vẫn giúp ích; chấp nhận khoảng lặng |
| Giảm áp lực khen | Nói rõ "mình không thiết kế cái này" (nếu đúng); không đổi nét mặt khi nghe chê |
| Hỏi trung tính, không dẫn dắt | "Điều gì làm thông tin này khó tìm?" · "Cái gì làm nó khó đọc?" · "Bạn sẽ đổi gì?" |
| Đừng ép | Đẩy quá sẽ khiến họ bịa câu trả lời; bỏ qua và sang task khác |

Câu **không** hỏi: "Bạn thấy giao diện có đẹp không?" — câu đó đo gu, không đo usability.

## 4. Thứ tự đúng khi làm (từ video)

1. Xác định **nhu cầu thông tin + chức năng** trước.
2. Tìm cách **trình bày hấp dẫn** cho đúng nhu cầu đó.
3. **So lại bản thiết kế với bảng ưu tiên ban đầu** — cái gì quan trọng nhất có còn ở vị trí
   tương xứng không? Nếu nó bị đẩy vào "Tuỳ chọn nâng cao" vì làm hỏng bố cục, đó là mất chức năng
   để lấy hình thức, không phải tối ưu.

Câu chốt để dùng khi tranh luận: **"appearance is a means to an end, not the end goal itself."**

## 5. Cách kiểm trong repo này

Thẩm mỹ **không đo được bằng máy** — đừng giả vờ. Cái đo được là **chi phí tương tác**:
đếm hành động để xong cùng một task ở các bản khác nhau.

`learn/notes/2026-12-09-aesthetic-usability-effect/demo.html`: 3 khung cùng task.
Đo bằng chuột thật (CDP `Input.dispatchMouseEvent`, viewport đủ cao):

| Khung | Số hành động |
|---|---|
| thô (Times New Roman, nút Windows 95) | 2 |
| thiết kế (field 36px + button md) | 2 |
| đẹp nhưng giấu nút Lưu trong "Tuỳ chọn nâng cao" | **3** |

Kết luận: đẹp không đổi chi phí; **thứ tự thông tin** mới đổi chi phí.

## Pitfalls

- **Lấy "nhìn đẹp" làm bằng chứng usability.** Trong báo cáo/review, "trông chuyên nghiệp" không phải
  dữ liệu. Cần: task success, số bước, thời gian, hoặc ít nhất là hành vi quan sát được.
- **Hỏi thẩm mỹ trước khi hỏi khó khăn.** Hỏi "thấy đẹp không" mở đầu sẽ neo toàn bộ câu trả lời sau đó.
  Hỏi "cái gì khó" trước.
- **Kết luận từ một người.** Một người khen màu sắc không phải bằng chứng hiệu ứng, cũng không phải
  bằng chứng UI tốt. Cần ≥ 5 người mới nói được gì (Nielsen: 5 người bắt ~85% lỗi).
- **Đánh giá thẩm mỹ trước khi dùng thử.** Ảnh Arcadis được khen lúc mới vào, bị chê sau vài task —
  nên hỏi sau khi làm task, không phải ngay khi mở trang.

## Nguồn

- NN/G article *The Aesthetic-Usability Effect* — https://www.nngroup.com/articles/aesthetic-usability-effect/ (© NN/G, chỉ ghi chú + tự dựng lại)
- NN/G video 2 phút, Kathryn Whitenton, 2021-10-22 — https://www.nngroup.com/videos/aesthetic-usability-effect/ (YouTube `NG7MINxqVE0`)
- Kurosu, M., & Kashimura, K. (1995). *Apparent Usability vs. Inherent Usability*. CHI '95.
- Norman, D. (2004). *Emotional Design*.
