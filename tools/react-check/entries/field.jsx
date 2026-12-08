import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/form/field/styles.css";
import Field, { Input, Textarea } from "@repo/components/neutral/form/field/Component.jsx";
import "@repo/components/neutral/action/button/styles.css";
import { Button } from "@repo/components/neutral/action/button/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ display: "grid", gap: 16, padding: 24, maxWidth: 560 }}>
      <Field label="Tên công thức" hint="Tối đa 60 ký tự" required>
        <Input placeholder="Phở bò Hà Nội" defaultValue="Bánh mì chảo Sài Gòn" />
      </Field>
      <Field label="Email liên hệ" error="Email chưa đúng định dạng">
        <Input type="email" defaultValue="khoi@" />
      </Field>
      <Field label="Mã công thức" disabled hint="Hệ thống sinh, không sửa được">
        <Input defaultValue="REC-2026-0148" />
      </Field>
      <Field label="Cách làm" hint="Mỗi bước một dòng">
        <Textarea rows={3} defaultValue="Đun nước dùng 6 tiếng" />
      </Field>
      <div style={{ display: "flex", gap: 12 }}>
        <Button>Lưu</Button>
        <Button variant="outline">Huỷ</Button>
      </div>
    </div>
  </StrictMode>,
);
