import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/feedback/toast/styles.css";
import "@repo/components/neutral/action/button/styles.css";
import { useToasts, ToastRegion } from "@repo/components/neutral/feedback/toast/Component.jsx";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";

function Demo() {
  const t = useToasts();
  return (
    <div style={{ padding: 24, display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Button onClick={() => t.push({ title: "Đã lưu công thức", desc: "Bún chả Hà Nội đã vào bộ sưu tập.", variant: "success" })}>
        Success
      </Button>
      <Button variant="outline" onClick={() => t.push({ title: "Đang đồng bộ", desc: "Thay đổi sẽ lên máy chủ trong vài giây." })}>
        Info
      </Button>
      <Button variant="destructive" onClick={() => t.push({ title: "Mất kết nối", desc: "Không gửi được thay đổi.", variant: "danger" })}>
        Danger
      </Button>
      <Button
        variant="ghost"
        onClick={() =>
          t.push({
            title: "Đã xoá công thức",
            action: { label: "Hoàn tác", onClick: () => console.log("undo") },
            variant: "info",
          })
        }
      >
        Có action
      </Button>
      <Button variant="ghost" onClick={() => { for (let i = 1; i <= 5; i++) t.push({ title: `Thông báo #${i}`, desc: "Kiểm giới hạn 3." }); }}>
        Bắn 5
      </Button>
      <ToastRegion toasts={t.toasts} onDismiss={t.dismiss} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Demo />
  </StrictMode>
);
