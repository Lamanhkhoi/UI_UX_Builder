import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PillNavbar from "@repo/components/neutral/navigation/pill-navbar/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PillNavbar
      brand="Lumen"
      items={[
        { label: "Trang chủ", href: "#home" },
        { label: "Giới thiệu", href: "#about" },
        { label: "Dự án", href: "#work" },
        { label: "Ấn phẩm", href: "#journal" },
      ]}
      current={0}
      cta={{ label: "Liên hệ", href: "#contact" }}
    />
  </StrictMode>,
);
