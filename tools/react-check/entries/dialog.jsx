import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/action/button/styles.css";
import "@repo/components/neutral/overlay/dialog/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";
import { Dialog } from "@repo/components/neutral/overlay/dialog/Component.jsx";

function App() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ padding: 24 }}>
      <Button id="open-dialog" onClick={() => setOpen(true)}>
        Xoá công thức…
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Xoá công thức này?"
        description="Công thức và 4 lần nấu đã ghi sẽ bị xoá. Không khôi phục được."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Giữ lại
            </Button>
            <Button variant="destructive" data-autofocus onClick={() => setOpen(false)}>
              Xoá
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>Kiểm tra focus trap, Escape và trả focus về nút mở.</p>
      </Dialog>
      <p id="state">{open ? "open" : "closed"}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
