# Visual design rules (Hobday) + Practical UI (Dannaway)

Nguồn: 3 nguồn — `practical-ui-preview.pdf` (Adham Dannaway, *Practical UI* free preview, 721 dòng text), `anthonyhobday.com/sideprojects/saferules/` (28 rules), `anthonyhobday.com` (hub → đọc thêm `/sideprojects/visualtechniques/` 211 techniques, `/sideprojects/visualconcepts/` 210 concepts, `/blog/20260411` *Notes on visual design*)
Loại: doc (PDF) + web
Ngày học: 2026-12-08 · Bản quyền: *Practical UI* là sách trả phí (chỉ free preview 3/100+ guideline) → **chỉ lưu note tự viết + link**, không copy nội dung; saferules/visualtechniques/visualconcepts là web công khai, vẫn chỉ trích rule + link
Đọc hết chưa: PDF **hết** (721/721 dòng). Saferules **hết** (28/28). Blog notes **hết phần chính**; `visualtechniques` và `visualconcepts` chỉ đọc **danh mục** (~40/211 và ~40/210 mục), chưa mở từng trang con.

## Ý chính (tối đa 7)

1. **Near-black/near-white thay vì #000/#fff**; neutral nên áp chút màu thương hiệu, **dưới 5% HSB saturation** — saferules §"Saturate your neutrals".
2. **Container vs nền: chênh brightness ≤12% (dark) / ≤7% (light)** — saferules §"Keep container colours within brightness limits"; đo được bằng tool (xem mục Kiểm chứng).
3. **Border của container phải tương phản với CẢ container và nền** — đặt giá trị "ở giữa" hai màu là mất viền — saferules §"Container borders should contrast…".
4. **Grouping có 4 mức, mạnh → nhạt:** container (common region) > proximity > similarity > continuity; nhóm nên có ≥2 cách rồi mới bỏ container — Practical UI Ch.4 §"Group related elements" (dòng 185–575 của PDF).
5. **Interaction cost đo được:** mục tiêu ≥ **48×48pt** (Fitts), giảm số lựa chọn (Hick); ví dụ dropdown → stepper: **3 click + 1 scroll → 2 click** — Practical UI Ch.1 §"Minimise interaction cost" (PDF dòng 107–173).
6. **Chữ: body ≥16px, dòng 40–80 ký tự (aim ~70)**; tracking/leading ngược chiều với cỡ chữ — Practical UI Ch.5 (dòng 589–647) + saferules §"Use a line length around 70 characters" + §"Lower letter spacing…".
7. **Hai loại cái đẹp:** classical (order, clarity, symmetry — an toàn nhưng nhạt) vs expressive (novel, high contrast, nhiều màu — hấp dẫn nhưng chia khán giả). Trang tốt = classical + **một** khoảnh khắc expressive — Hobday blog "Notes on visual design" §Classical and expressive aesthetics (dẫn Lavie & Tractinsky).

## Ví dụ cụ thể (có số liệu)

- **Nested radius:** ngoài 30px, khe 20px → trong **10px** (30−20). Công thức trừ thẳng, không cần cảm nhận (saferules §"Nest corners properly").
- **Shadow:** offset Y 4px → blur **8px** (gấp đôi); càng gần thì shadow càng mờ và càng nhạt (saferules §"Make drop shadow blur values double…").
- **Button:** padding ngang **gấp đôi** padding dọc (ví dụ 60px ngang / 30px dọc) để người dùng nhận ra là nút (saferules §"Make horizontal padding twice…").
- **Đo thật trên palette của mình** bằng `tools/palette-check.py`:
  - `vhs-cream-ink`: container `#141515` trên nền `#0B0D10` → **Δbrightness 1.9%** (limit 12) → đạt; contrast 1.06:1.
  - `navy-lime-white`: container `#F3F5F7` trên `#FFFFFF` → **Δbrightness 3.1%** (limit 7) → đạt.
  - Phản ví dụ cho rule 5%: `#0B0D10` của Street Drop có **S = 31.2%** (hue 216) mà vẫn đọc ra "đen", vì B chỉ 6.3% → ngưỡng 5% chỉ đúng cho neutral tầm trung, không áp cho near-black.
  - `#F7F3E6` (cream) có S = 6.9% → **vượt** 5%, chấp nhận được nhưng nên biết mình đang phá rule.
- **12-column grid:** chia được 1/2/3/4/6 cột (saferules §"If you use a horizontal grid, use 12 columns").
- **Lỗi "hai ranh giới cứng cạnh nhau":** đổi màu nền + viền container + đường kẻ nằm sát nhau → giữ một cái thôi (saferules §"Don't put two hard divides next to each other").

## Áp dụng được vào đâu

| Ý | Dự án / thư mục |
|---|---|
| 28 rules + 3 guideline | skill `ui-visual-design` (mới) |
| Tool đo HSB brightness/saturation | `tools/palette-check.py` (mới) |
| Rule container/border/depth | review UI Green Bowl (Bảng tin, Công thức) — card đang dùng bóng đổ, sẽ kiểm Δbrightness |
| Grouping 4 cách | form/settings trong Green Bowl: bỏ card ở nhóm chỉ cần proximity |
| Interaction cost | luồng thêm công thức vào bộ sưu tập (dropdown → stepper nếu có chọn số lượng) |

## Kiểm chứng

| Ý | Cách kiểm | Kết quả |
|---|---|---|
| Container brightness ≤12% / ≤7% | `python tools/palette-check.py --pair` trên 2 palette thật | đúng — 1.9% và 3.1%, đều dưới ngưỡng |
| Neutral ≤5% saturation | `palette-check.py` đo HSB | đúng một phần — `#141515` 4.8% ✓, `#F7F3E6` 6.9% ✗, `#0B0D10` 31.2% ✗ (near-black ngoại lệ) |
| Nested radius = outer − gap | số học 30−20 | đúng (định nghĩa, không cần đo) |
| Shadow blur = 2× distance | không đo được — là quy ước thẩm mỹ | **chưa kiểm chứng**, chỉ ghi như default |
| Body ≥16px, dòng 40–80 ký tự | 2 nguồn độc lập khớp nhau (PDF 40–80; Hobday ~70) | đúng (đồng thuận), chưa A/B test |
| Contrast chữ 4.5:1 | `tools/contrast.py` (đã chạy ở các note trước) | đúng |
| 211 techniques / 210 concepts | chỉ đọc danh mục, chưa mở trang con | **chưa kiểm chứng** nội dung từng mục |

## Câu hỏi còn mở

- `visualtechniques` (211) và `visualconcepts` (210) là thư viện rất lớn; nên mở dần khi làm dự án cụ thể thay vì đọc hết một lượt — có mục nào đáng thành `components/` không?
- Rule "no shadows in dark UIs" có mâu thuẫn với phong cách kính mờ/nổi của MotionSites (dùng blur + border chứ không shadow) → thực ra **ủng hộ** rule, nhưng cần ghi rõ cách thay thế: brightness step + border + backdrop-blur.
- Sách *Practical UI* full 100+ guideline: có đáng mua không (bản preview chỉ 3 guideline nhưng đã rất cụ thể có số).

## Quyết định cho từng ý

| Ý | Thành | Vị trí |
|---|---|---|
| 28 rules + 3 guideline + classical/expressive | skill | `ui-visual-design` |
| Đo HSB brightness/saturation | artifact | `tools/palette-check.py` |
| Visual techniques / concepts library | chưa giữ (danh mục) | link trong skill, mở khi cần |
| Số liệu kiểm chứng | note | file này, mục Kiểm chứng |
