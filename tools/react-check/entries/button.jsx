import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/action/button/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, padding: 24, alignItems: "center" }}>
      <Button>Lưu công thức</Button>
      <Button variant="secondary" size="sm">Lưu nháp</Button>
      <Button variant="outline" size="lg">Xem trước</Button>
      <Button variant="ghost">Huỷ</Button>
      <Button variant="destructive">Xoá</Button>
      <Button variant="link">Xem tất cả</Button>
      <Button disabled>Disabled</Button>
      <Button as="a" href="#x">Là thẻ a</Button>
      <Button size="icon" aria-label="Thêm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Button>
    </div>
  </StrictMode>,
);
