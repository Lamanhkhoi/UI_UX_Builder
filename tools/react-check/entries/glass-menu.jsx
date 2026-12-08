import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import GlassMenu from "@repo/components/neutral/navigation/glass-menu/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GlassMenu
      brand="Lumen"
      columns={[
        { title: "Studio", links: [{ label: "Giới thiệu", href: "#a" }, { label: "Dự án", href: "#b", current: true }] },
        { title: "Dịch vụ", links: [{ label: "Nhận diện thương hiệu", href: "#c" }, { label: "Thiết kế website", href: "#d" }] },
      ]}
      cta={{ label: "Bắt đầu dự án", href: "#e", note: "Phản hồi trong 1 ngày làm việc." }}
      footer="© 2026 Lumen Studio"
    />
    <p style={{ marginTop: 40 }}>Nội dung trang phía sau</p>
  </StrictMode>,
);
