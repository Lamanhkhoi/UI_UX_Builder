import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/action/button/styles.css";
import "@repo/components/neutral/overlay/tooltip/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";
import { Tooltip } from "@repo/components/neutral/overlay/tooltip/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ padding: 40, display: "flex", gap: 16, flexWrap: "wrap" }}>
      <Tooltip content="Lưu vào bộ sưu tập của bạn" side="top">
        {(props) => (
          <Button {...props} variant="outline" aria-label="Lưu">
            Lưu
          </Button>
        )}
      </Tooltip>
      <Tooltip content="Chia sẻ cho nhóm đang nấu" side="bottom">
        {(props) => (
          <Button {...props} variant="outline" aria-label="Chia sẻ">
            Chia sẻ
          </Button>
        )}
      </Tooltip>
      <Tooltip content="Nhân bản (⌘D)" side="right">
        {(props) => <Button {...props}>Nhân bản</Button>}
      </Tooltip>
    </div>
  </StrictMode>
);
