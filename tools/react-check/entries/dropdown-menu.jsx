import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/action/button/styles.css";
import "@repo/components/neutral/overlay/dropdown-menu/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@repo/components/neutral/overlay/dropdown-menu/Component.jsx";

function App() {
  const [picked, setPicked] = useState("—");
  const menu = (label, align) => (
    <DropdownMenu
      align={align}
      trigger={(props) => (
        <Button {...props} variant="outline">
          {label}
        </Button>
      )}
    >
      <DropdownMenuLabel>khoi.nguyen@example.com</DropdownMenuLabel>
      <DropdownMenuItem shortcut="⌘S" onSelect={() => setPicked("Công thức đã lưu")}>
        Công thức đã lưu
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={() => setPicked("Cài đặt")}>Cài đặt</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem disabled>Quản lý nhóm (cần quyền)</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem tone="danger" onSelect={() => setPicked("Đăng xuất")}>
        Đăng xuất
      </DropdownMenuItem>
    </DropdownMenu>
  );
  return (
    <div style={{ padding: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
      <span id="menu-a">{menu("Tài khoản", "start")}</span>
      <span id="menu-b">{menu("Thao tác", "end")}</span>
      <p id="picked">Đã chọn: {picked}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
