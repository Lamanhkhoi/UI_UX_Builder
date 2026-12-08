// alert — bản React, không phụ thuộc Radix/Tailwind.
// Ý tưởng từ shadcn/ui (MIT, commit c666d3c) — viết lại theo token của repo.
//
// Dùng:
//   <Alert title="Đã lưu" >Công thức đã được đưa vào bộ sưu tập.</Alert>
//   <Alert variant="danger" title="Không lưu được" role="alert">Thử lại sau ít phút.</Alert>
//
// role: "danger" tự đặt role="alert" (screen reader đọc ngay), còn lại role="status".
const ICONS = {
  info: "M12 8h.01M11 12h1v4h1",
  success: "m5 13 4 4L19 7",
  danger: "M12 8v5m0 3.5v.5M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
};

export function Alert({ variant = "info", title, children, action, icon = true, className = "", ...props }) {
  const v = ["info", "success", "danger"].includes(variant) ? variant : "info";
  return (
    <div
      data-variant={v}
      role={v === "danger" ? "alert" : "status"}
      className={`ui-alert ${className}`.trim()}
      {...props}
    >
      {icon && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {v === "info" && (<><circle cx="12" cy="12" r="9" /><path d={ICONS.info} /></>)}
          {v === "success" && (<><circle cx="12" cy="12" r="9" /><path d={ICONS.success} /></>)}
          {v === "danger" && <path d={ICONS.danger} />}
        </svg>
      )}
      <div>
        {title && <p className="ui-alert__title">{title}</p>}
        {children && <p className="ui-alert__desc">{children}</p>}
      </div>
      {action && <div className="ui-alert__action">{action}</div>}
    </div>
  );
}

export default Alert;
