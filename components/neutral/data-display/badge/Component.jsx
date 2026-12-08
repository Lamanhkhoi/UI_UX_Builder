// badge — bản React, không phụ thuộc Radix/Tailwind.
// Ý tưởng từ shadcn/ui (MIT, commit c666d3c) — viết lại theo token của repo.
//
// Dùng:
//   <Badge>Món Việt</Badge>
//   <Badge variant="outline" size="sm">30 phút</Badge>
//   <Badge variant="success">Đã duyệt</Badge>
//   <Badge variant="secondary" dot>Đang mở</Badge>
//
// Badge KHÔNG bấm được. Cần bấm → <Button size="xs">.
const VARIANTS = ["default", "secondary", "outline", "success", "danger"];

export function Badge({ variant = "default", size = "md", dot = false, className = "", children, ...props }) {
  const v = VARIANTS.includes(variant) ? variant : "default";
  return (
    <span data-variant={v} data-size={size} className={`ui-badge ${className}`.trim()} {...props}>
      {dot && <span className="ui-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export default Badge;
