import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/feedback/alert/styles.css";
import Alert from "@repo/components/neutral/feedback/alert/Component.jsx";
import "@repo/components/neutral/action/button/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ display: "grid", gap: 12, padding: 24, maxWidth: 640 }}>
      <Alert title="Bản nháp được lưu">Quay lại sau, công thức vẫn còn.</Alert>
      <Alert variant="success" title="Đã gửi duyệt">Phản hồi trong 24 giờ.</Alert>
      <Alert variant="danger" title="Không lưu được">Máy chủ không phản hồi.</Alert>
      <Alert variant="info" icon={false} title="Quy định mới">
        Công thức cần ghi rõ định lượng theo gram.
      </Alert>
      <Alert
        variant="danger"
        title="Phiên đăng nhập đã hết hạn"
        action={<Button size="sm">Đăng nhập lại</Button>}
      >
        Đăng nhập lại để tiếp tục soạn công thức.
      </Alert>
    </div>
  </StrictMode>,
);
