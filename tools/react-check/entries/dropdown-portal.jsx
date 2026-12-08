import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/action/button/styles.css";
import "@repo/components/neutral/overlay/dropdown-menu/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@repo/components/neutral/overlay/dropdown-menu/Component.jsx";

const items = (align) => (
  <>
    <DropdownMenuItem shortcut="⌘S">Công thức đã lưu</DropdownMenuItem>
    <DropdownMenuItem>Cài đặt</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem tone="danger">Đăng xuất</DropdownMenuItem>
  </>
);

function Menu({ id, portal, align = "start" }) {
  return (
    <div id={"wrap-" + id} style={{ overflow: "hidden", height: 64, border: "1px solid #ccc", padding: 8 }}>
      <DropdownMenu
        portal={portal}
        align={align}
        trigger={(props) => (
          <Button {...props} variant="outline" id={"trig-" + id}>
            {portal ? "portal" : "absolute"}
          </Button>
        )}
      >
        {items(align)}
      </DropdownMenu>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ padding: 40, display: "grid", gap: 32 }}>
      <p style={{ margin: 0, fontSize: 13, color: "#666" }}>
        Cả hai nút nằm trong cùng một khung <code>overflow: hidden</code> cao 64px.
        Menu “absolute” bị cắt; menu “portal” thoát ra ngoài và hiển thị đủ.
      </p>
      <Menu id="a" portal={false} />
      <Menu id="b" portal align="end" />
    </div>
  </StrictMode>
);
