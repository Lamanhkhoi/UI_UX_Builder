// button — bản React, KHÔNG phụ thuộc Radix/shadcn/Tailwind.
// Cấu trúc giữ trong styles.css; component chỉ map props → data-attributes.
// Ý tưởng từ shadcn/ui (MIT, commit c666d3c) — viết lại theo token của repo.
//
// Dùng:
//   <Button>Lưu công thức</Button>
//   <Button variant="outline" size="sm">Huỷ</Button>
//   <Button as="a" href="/cong-thuc">Xem tất cả</Button>
//   <Button size="icon" aria-label="Đóng"><XIcon /></Button>
import { forwardRef } from "react";

const VARIANTS = ["default", "secondary", "outline", "ghost", "destructive", "link"];
const SIZES = ["xs", "sm", "md", "lg", "icon", "icon-sm", "icon-lg"];

export const Button = forwardRef(function Button(
  { variant = "default", size = "md", as: Comp = "button", className = "", children, ...props },
  ref,
) {
  const v = VARIANTS.includes(variant) ? variant : "default";
  const s = SIZES.includes(size) ? size : "md";
  const isButton = Comp === "button";

  return (
    <Comp
      ref={ref}
      // button thật thì mặc định type="button" để không submit form ngoài ý muốn
      {...(isButton ? { type: props.type ?? "button" } : { role: "button" })}
      data-variant={v}
      data-size={s}
      className={`ui-btn ${className}`.trim()}
      {...props}
    >
      {children}
    </Comp>
  );
});

export default Button;
