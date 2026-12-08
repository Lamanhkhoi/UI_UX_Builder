# table

Bảng dữ liệu có sắp xếp, trạng thái rỗng, chọn dòng.

| | |
|---|---|
| Style | `neutral` (`colors/neutral-ink/tokens.css`, light + dark) |
| Loại | data-display |
| Dùng ở | **chưa dùng (bài học)** |
| Nguồn | API từ shadcn/ui `bases/base/ui/table.tsx` (MIT, commit `c666d3c`) — tự viết lại phần sort + empty |
| File | `demo.html` · `Component.jsx` · `styles.css` · `README.md` · `preview.png` |

## API

```jsx
<DataTable
  columns={[
    { key: "name", header: "Công thức", sortable: true },
    { key: "time", header: "Thời gian", sortable: true, align: "end" },
    { key: "level", header: "Độ khó", render: (row) => <Badge>{row.level}</Badge> },
  ]}
  rows={rows}
  initialSort={{ key: "time", dir: "asc" }}
  onRowClick={(row) => …}
  selectedKey={selectedId}
  density="default"          // default | compact
  empty={{ title: "Chưa có dữ liệu", hint: "Thử đổi bộ lọc." }}
  caption="Công thức của nhóm"
/>
```

Bấm tiêu đề: `asc → desc → none` (lần 3 trả về thứ tự gốc).

## Số đo / hành vi đã kiểm

| Kiểm | Kết quả |
|---|---|
| `aria-sort` ban đầu | `["none","none",null,"none"]` — cột không sort không có attribute |
| Sort chuỗi (vi) | `Bún, Cá, Canh, Gỏi, Phở, Trứng` — `localeCompare("vi")`, "Á" đứng cạnh "A" |
| Sort số | `5, 15, 20, 25, 60, 180` — không phải sort chuỗi (`"180" < "5"`) |
| Bấm lần 3 | `aria-sort="none"`, trả về đúng thứ tự gốc |
| 375px | **trang không tràn** (`overflow 0`), bảng cuộn trong wrapper `560/335` |
| Chọn dòng | `aria-selected="true"` + vạch 3px bên trái (không chỉ đổi màu nền) |
| Empty | một `<td colspan>` với `strong` + hint |
| Density | `data-density="compact"` → padding 9px → 5px |

## Pitfalls

1. **`aria-sort` đặt sai chỗ.** Nó thuộc `<th>`, không phải `<button>` hay `<table>`. Nếu đặt trên nút, screen reader không đọc "đã sắp xếp theo cột này".
2. **Sort chuỗi cho cột số.** `"180" < "5"` theo alphabet — cột thời gian sẽ sai thứ tự. Cần `data-type=number` hoặc `sortValue`.
3. **Không có cột cố định → tràn trang ở 375px.** Bảng 5 cột tối thiểu 560px; phải để **wrapper** cuộn, không để `body` cuộn ngang. Khác biệt: `document.scrollWidth == clientWidth` vẫn đúng, chỉ `wrap.scrollWidth > wrap.clientWidth`.
4. **Header không sticky** khi bảng dài → cuộn xuống mất tên cột. `position: sticky` trên `thead th` (kèm `z-index` và nền đặc, nếu không nội dung sẽ chui qua).
5. **`<td colspan>` cho empty phải bằng đúng số cột**, nếu không bảng vỡ layout. Component dùng `columns.length`.
6. **Không dùng `role="grid"`** trừ khi có điều hướng ô bằng mũi tên. Bảng thường + nút sort là đủ; `role="grid"` hứa hẹn tương tác mà bảng không có.
