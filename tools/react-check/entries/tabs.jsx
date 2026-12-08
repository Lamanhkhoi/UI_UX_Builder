import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/navigation/tabs/styles.css";
import { Tabs, TabsList, TabsTrigger, TabsPanel } from "@repo/components/neutral/navigation/tabs/Component.jsx";

function App() {
  const [value, setValue] = useState("all");
  return (
    <div style={{ padding: 24, display: "grid", gap: 32 }}>
      <div>
        <Tabs defaultValue="all" onValueChange={setValue}>
          <TabsList aria-label="Lọc công thức">
            <TabsTrigger value="all">Tất cả</TabsTrigger>
            <TabsTrigger value="mine">Của tôi</TabsTrigger>
            <TabsTrigger value="saved">Đã lưu</TabsTrigger>
            <TabsTrigger value="org" disabled>
              Nhóm (sắp có)
            </TabsTrigger>
          </TabsList>
          <TabsPanel value="all">24 công thức · 6 món nấu trong 20 phút</TabsPanel>
          <TabsPanel value="mine">7 công thức bạn tạo</TabsPanel>
          <TabsPanel value="saved">3 công thức đã lưu</TabsPanel>
        </Tabs>
        <p id="tabvalue">{value}</p>
      </div>
      <Tabs defaultValue="ing" variant="line">
        <TabsList aria-label="Công thức và cách nấu">
          <TabsTrigger value="ing">Nguyên liệu</TabsTrigger>
          <TabsTrigger value="steps">Cách nấu</TabsTrigger>
          <TabsTrigger value="notes">Ghi chú</TabsTrigger>
        </TabsList>
        <TabsPanel value="ing">Thịt ba chỉ 300 g · mắm, đường, tiêu</TabsPanel>
        <TabsPanel value="steps">Ướp 20 phút · nướng 12 phút</TabsPanel>
        <TabsPanel value="notes">Nồi chiên: 200°C, 14 phút</TabsPanel>
      </Tabs>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
