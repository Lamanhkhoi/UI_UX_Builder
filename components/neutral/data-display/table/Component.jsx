/* table — React thuần. data-slot theo shadcn/ui `bases/base/ui/table.tsx`
   (MIT, commit c666d3c) — bản gốc chỉ là các thẻ styled; ở đây thêm sort + empty.

   Vì sao sort nằm trong component: `aria-sort` phải nằm trên <th>, còn nút bấm phải nằm
   TRONG <th>. Nếu để nơi khác tự làm, chín trên mười chỗ sẽ quên aria-sort và screen reader
   không biết bảng đang sắp xếp theo cột nào.

   So sánh: chuỗi dùng localeCompare("vi") để "Á" đứng cạnh "A"; số trừ nhau; null luôn cuối. */

import { useMemo, useState } from "react";

function compare(a, b) {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "vi", { numeric: true, sensitivity: "base" });
}

export function DataTable({
  columns,
  rows,
  initialSort = null,
  caption,
  density = "default",
  empty = { title: "Chưa có dữ liệu", hint: "Thử đổi bộ lọc hoặc thêm mục mới." },
  rowKey = (row, i) => row.id ?? i,
  onRowClick,
  selectedKey,
  footer,
}) {
  const [sort, setSort] = useState(initialSort); // { key, dir: "asc" | "desc" } | null

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return rows;
    const get = col.sortValue || ((row) => row[col.key]);
    const copy = [...rows];
    copy.sort((ra, rb) => {
      const r = compare(get(ra), get(rb));
      return sort.dir === "asc" ? r : -r;
    });
    return copy;
  }, [rows, sort, columns]);

  const toggle = (key) => {
    setSort((s) => {
      if (!s || s.key !== key) return { key, dir: "asc" };
      if (s.dir === "asc") return { key, dir: "desc" };
      return null; // bấm lần 3: bỏ sắp xếp, trả về thứ tự gốc
    });
  };

  return (
    <div className="ui-table-wrap">
      <table className="ui-table" data-slot="table" data-density={density}>
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => {
              const active = sort?.key === col.key;
              const ariaSort = active ? (sort.dir === "asc" ? "ascending" : "descending") : "none";
              return (
                <th
                  key={col.key}
                  scope="col"
                  data-key={col.key}
                  aria-sort={col.sortable ? ariaSort : undefined}
                  data-align={col.align}
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className="ui-table__sort"
                      onClick={() => toggle(col.key)}
                      // nhãn đọc rõ trạng thái, vì icon mũi tên là aria-hidden
                      aria-label={`Sắp xếp theo ${col.header}${
                        active ? (sort.dir === "asc" ? " (đang tăng dần)" : " (đang giảm dần)") : ""
                      }`}
                    >
                      {col.header}
                      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        {active && sort.dir === "desc" ? (
                          <path d="M6 2.5v7M3.2 6.7 6 9.5l2.8-2.8" />
                        ) : (
                          <path d="M6 9.5v-7M3.2 5.3 6 2.5l2.8 2.8" />
                        )}
                      </svg>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <div className="ui-table__empty" data-slot="table-empty">
                  <strong>{empty.title}</strong>
                  {empty.hint}
                </div>
              </td>
            </tr>
          ) : (
            sorted.map((row, i) => {
              const key = rowKey(row, i);
              const selected = selectedKey != null && key === selectedKey;
              return (
                <tr
                  key={key}
                  aria-selected={selected ? "true" : undefined}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  style={onRowClick ? { cursor: "pointer" } : undefined}
                >
                  {columns.map((col) => (
                    <td key={col.key} data-align={col.align}>
                      {col.render ? col.render(row, sort) : row[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
        {footer && <tfoot>{footer}</tfoot>}
      </table>
    </div>
  );
}

export default DataTable;
