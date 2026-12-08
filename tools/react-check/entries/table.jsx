import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/data-display/table/styles.css";
import "@repo/components/neutral/data-display/badge/styles.css";
import { DataTable } from "@repo/components/neutral/data-display/table/Component.jsx";
import { Badge } from "@repo/components/neutral/data-display/badge/Component.jsx";

const ROWS = [
  { id: 1, name: "Bún chả Hà Nội", time: 25, level: "Trung bình", updated: "2 ngày trước" },
  { id: 2, name: "Phở bò", time: 180, level: "Khó", updated: "5 ngày trước" },
  { id: 3, name: "Trứng chiên", time: 5, level: "Dễ", updated: "hôm nay" },
  { id: 4, name: "Gỏi cuốn", time: 20, level: "Trung bình", updated: "1 tuần trước" },
];

const COLUMNS = [
  { key: "name", header: "Công thức", sortable: true },
  { key: "time", header: "Thời gian", sortable: true, align: "end" },
  {
    key: "level",
    header: "Độ khó",
    render: (row) => (
      <Badge variant={row.level === "Khó" ? "danger" : row.level === "Dễ" ? "success" : "secondary"}>
        {row.level}
      </Badge>
    ),
  },
  { key: "updated", header: "Cập nhật", sortable: true },
];

function Demo() {
  const [selected, setSelected] = useState(null);
  const [rows, setRows] = useState(ROWS);
  return (
    <div style={{ padding: 24, display: "grid", gap: 20 }}>
      <DataTable
        columns={COLUMNS}
        rows={rows}
        caption="Công thức của nhóm"
        initialSort={{ key: "time", dir: "asc" }}
        selectedKey={selected}
        onRowClick={(row) => setSelected(row.id)}
        empty={{ title: "Không còn công thức nào", hint: "Thêm công thức mới để tiếp tục." }}
      />
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={() => setRows([])}>Giả lập rỗng</button>
        <button type="button" onClick={() => setRows(ROWS)}>Khôi phục</button>
        <span id="selected">{selected ?? "—"}</span>
      </div>
      <DataTable columns={COLUMNS.slice(0, 2)} rows={[]} density="compact" empty={{ title: "Trống", hint: "Chưa có gì." }} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Demo />
  </StrictMode>
);
