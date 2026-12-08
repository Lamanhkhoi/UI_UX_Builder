import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import StepperForm, { strength, checks } from "@repo/components/neutral/form/stepper-form/Component.jsx";

window.__strength = strength;
window.__checks = checks;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StepperForm
      checkEmail={async (e) => {
        await wait(500);
        return e === "da-dung@example.com" ? "Email này đã có tài khoản. Đăng nhập?" : "";
      }}
      onSubmit={async (v) => {
        await wait(600);
        if (v.name.includes("lỗi")) throw new Error("Máy chủ đang bận, bạn thử lại sau ít phút.");
      }}
    />
  </StrictMode>,
);
