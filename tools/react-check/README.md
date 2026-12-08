# react-check

Chạy thử `Component.jsx` **thật** của thư viện trong trình duyệt, không cần tạo dự án Vite. Mở bằng `file://`, chạy React 19 ở chế độ **StrictMode**, nên lỗi effect chạy 2 lần cũng lộ ra.

## Cài 1 lần

```bash
cd tools/react-check
npm install          # esbuild + react + react-dom; node_modules đã gitignore
```

## Dùng

```bash
node build.mjs entries/pill-navbar.jsx              # → out/pill-navbar/index.html
node build.mjs entries/stepper-form.jsx --theme dark
```

Mở `out/<tên>/index.html` bằng trình duyệt. Mọi lỗi (`error` + `console.error`) được ghi vào `window.__errs`, nên script test chỉ cần đọc `window.__errs` (phải ra `[]`).

## Viết entry mới

```jsx
// entries/<tên>.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import X from "@repo/components/neutral/<loại>/<tên>/Component.jsx";   // @repo = thư mục gốc repo

createRoot(document.getElementById("root")).render(<StrictMode><X /></StrictMode>);
```

## Lưu ý khi test

- **Hover trong React không giả lập được bằng `dispatchEvent(new PointerEvent("pointerenter"))`**, vì React lắng nghe `pointerover` ở root. Dùng chuột thật: CDP `Input.dispatchMouseEvent type=mouseMoved`.
- Tab trình duyệt tự động thường **bị ẩn** → `requestAnimationFrame` chỉ chạy khoảng 1 lần/giây. Gọi `Page.bringToFront` + `Emulation.setFocusEmulationEnabled` trước khi đo animation.
- `out/` đã gitignore. Không commit.
