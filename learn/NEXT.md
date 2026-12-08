# Việc tiếp — đợt 5 (đề xuất, chưa làm)

Ghi ngày 2026-12-09. Mỗi việc có **tiêu chí nghiệm thu đo được** để không tự khen.

## 1. `select` / `combobox` — mảnh thiếu lớn nhất

Giữa `field` (nhập tay) và `table` (hiển thị) hiện không có gì để **chọn từ danh sách dài**.

Phải làm:
- `role="combobox"` + `aria-expanded` + `aria-controls` + `aria-activedescendant` (hoặc roving focus)
- gõ để lọc, `ArrowDown/Up`, `Enter`, `Escape`, `Home/End`
- trạng thái: loading (đang tải danh sách), empty ("không tìm thấy"), disabled, invalid
- nhiều lựa chọn (multi) — chip bên trong, `Backspace` xoá chip cuối
- 375px: danh sách không tràn ngang, mở lên khi thiếu chỗ

Nghiệm thu: 12 dòng dữ liệu thật (tên món Việt có dấu), lọc "bún" còn 3, chọn bằng bàn phím không cần chuột, đóng bằng `Escape` trả focus, `aria-activedescendant` trỏ đúng id, không tràn 3 mốc, verify 3 engine sạch.

## 2. Test screen reader thật (thay vì chỉ axe)

Axe bắt được cấu trúc, không bắt được **thứ tự đọc** và **câu thông báo**.

Phải làm:
- Windows: NVDA (miễn phí) + Chrome; hoặc Narrator có sẵn
- Ghi lại 5 kịch bản: mở dialog, đóng dialog, mở menu, tooltip khi focus, toast xuất hiện
- So sánh với kỳ vọng: dialog đọc tiêu đề rồi "dialog", toast đọc nội dung 1 lần (không 2), tooltip đọc sau khi focus 1 nhịp

Nghiệm thu: bảng "kỳ vọng vs thực tế" cho 5 kịch bản; chỗ nào sai thì sửa hoặc ghi "giới hạn đã biết".

## 3. Audit heuristics trên 1 trang thật bằng công cụ mới

Dùng `learn/notes/2026-12-09-ux-foundations/demo.html` chấm **một trang thật** (ví dụ trang chủ một site Việt), xuất markdown, lưu vào `learn/done/` như một ví dụ mẫu.

Nghiệm thu: file markdown có ≥ 5 issue, mỗi issue có heuristic số + severity + gợi ý sửa; ít nhất 1 issue ghi rõ "vi phạm nhưng là đánh đổi hợp lý" để thể hiện đúng tinh thần NN/G.

## Không làm ở đợt 5

- Port thêm style shadcn (chưa cần — đã có bằng chứng style layer).
- Registry (`registry.json`): chưa tới ngưỡng, xem `ui-component-library` §11.
- Motion nâng cao: đã có `ui-motion-craft` + `cinematic-scroll-motion`, chưa có nhu cầu mới.
