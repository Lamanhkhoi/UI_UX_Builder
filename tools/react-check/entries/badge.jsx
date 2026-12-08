import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/data-display/badge/styles.css";
import Badge from "@repo/components/neutral/data-display/badge/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: 24 }}>
      <Badge>Món Việt</Badge>
      <Badge variant="secondary" size="sm">30 phút</Badge>
      <Badge variant="outline">Dễ</Badge>
      <Badge variant="success" dot>Đang hoạt động</Badge>
      <Badge variant="danger">Bị từ chối</Badge>
    </div>
  </StrictMode>,
);
