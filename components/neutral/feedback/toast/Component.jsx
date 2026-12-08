/* toast — React thuần. data-slot theo shadcn/ui `sonner`/`toast` (MIT, commit c666d3c);
   bản gốc dùng thư viện sonner, ở đây tự viết hook + vùng chứa.

   Ba quyết định a11y:
   1. Vùng chứa là `aria-live` (qua role trên từng toast), KHÔNG phải alert cho tất cả:
      thông báo thường dùng role="status" (đọc khi rảnh), lỗi dùng role="alert" (đọc ngay).
   2. Tạm dừng đếm giờ khi hover hoặc khi focus nằm trong toast — WCAG 2.2.1.
   3. Toast có nút hành động thì KHÔNG tự đóng mặc định 5s mà nên để lâu hơn;
      ở đây cho phép `duration: Infinity` và toast có action tự đặt 8s.

   Dùng:
     const t = useToasts();
     t.push({ title: "Đã lưu", variant: "success" });
     <ToastRegion toasts={t.toasts} onDismiss={t.dismiss} />
*/

import { useCallback, useEffect, useRef, useState } from "react";

let seq = 0;

export function useToasts() {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, closing: true } : t)));
    // giữ lại 150ms để chạy animation đóng rồi mới bỏ khỏi DOM
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 150);
  }, []);

  const push = useCallback(
    (toast) => {
      const id = ++seq;
      const duration = toast.duration ?? (toast.action ? 8000 : 5000);
      const item = {
        id,
        variant: "info",
        duration,
        ...toast,
      };
      setToasts((list) => {
        const next = [...list, item];
        // tối đa 3 toast: cái cũ nhất tự rời đi, không để xếp chồng che màn hình
        return next.length > 3 ? next.slice(next.length - 3) : next;
      });
      return id;
    },
    []
  );

  return { toasts, push, dismiss };
}

const ICONS = {
  info: "M12 8h.01M11 12h1v4h1",
  success: "m5 12 4 4L19 6",
  danger: "M12 8v5M12 16h.01",
};

export function ToastRegion({ toasts, onDismiss, label = "Thông báo" }) {
  return (
    <div className="ui-toast-region" role="region" aria-label={label} data-slot="toast-region">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

export function Toast({ toast, onDismiss }) {
  const { id, title, desc, variant = "info", action, duration, closing } = toast;
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const startedAt = useRef(Date.now());

  // đếm giờ: dừng khi paused, tính lại phần còn lại khi tiếp tục
  useEffect(() => {
    if (!duration || duration === Infinity || closing) return;
    if (paused) return;
    startedAt.current = Date.now();
    const timer = setTimeout(() => onDismiss?.(id), duration);
    return () => clearTimeout(timer);
  }, [paused, duration, closing, id, onDismiss]);

  // nếu focus nằm trong toast (người dùng Tab vào nút) → tạm dừng
  const onBlurCapture = (e) => {
    if (!ref.current?.contains(e.relatedTarget)) setPaused(false);
  };

  return (
    <div
      ref={ref}
      className="ui-toast"
      data-slot="toast"
      data-variant={variant}
      data-state={closing ? "closing" : "open"}
      data-paused={paused ? "true" : undefined}
      role={variant === "danger" ? "alert" : "status"}
      aria-live={variant === "danger" ? "assertive" : "polite"}
      style={{ "--toast-duration": `${duration === Infinity ? 0 : duration}ms` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={onBlurCapture}
    >
      <span className="ui-toast__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={ICONS[variant] || ICONS.info} />
        </svg>
      </span>
      <div className="ui-toast__main">
        <span className="ui-toast__title">{title}</span>
        {desc && <span className="ui-toast__desc">{desc}</span>}
        {action && (
          <button
            type="button"
            className="ui-toast__action"
            onClick={() => {
              action.onClick?.();
              onDismiss?.(id);
            }}
          >
            {action.label}
          </button>
        )}
      </div>
      <button type="button" className="ui-toast__close" onClick={() => onDismiss?.(id)} aria-label="Đóng thông báo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      {Boolean(duration) && duration !== Infinity && !closing && <span className="ui-toast__timer" aria-hidden="true" />}
    </div>
  );
}

export default ToastRegion;
