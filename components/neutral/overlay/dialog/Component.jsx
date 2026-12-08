/* dialog — bản React thuần, KHÔNG dùng Radix/Base UI.
   Ý tưởng API từ shadcn/ui `bases/base/ui/dialog.tsx` (MIT, commit c666d3c) —
   tự viết lại phần hành vi, vì bản gốc chỉ là wrapper mỏng quanh Base UI.

   Thứ tự đúng để modal không "nói dối" người dùng:
   1. mở: nhớ phần tử đang focus → khoá cuộn → inert nền → đưa focus vào dialog
   2. trong: Tab/Shift+Tab quẩn trong dialog, Escape đóng
   3. đóng: bỏ inert → mở cuộn → TRẢ focus về chỗ cũ

   Điểm dễ sai: cleanup phải đối xứng với setup, vì React 19 StrictMode chạy effect
   hai lần. Thiếu cleanup thì lần thứ hai `inert` dính lại và cả trang thành bất động. */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function focusable(root) {
  if (!root) return [];
  // getClientRects().length > 0: loại phần tử đang bị ẩn (display:none không có rect)
  return Array.from(root.querySelectorAll(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0 && !el.hasAttribute("inert")
  );
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnBackdrop = true,
  closeOnEscape = true,
  showClose = true,
  initialFocus = null, // selector, ví dụ '[data-autofocus]'
}) {
  const [mounted, setMounted] = useState(open);
  const [state, setState] = useState(open ? "open" : "closed");
  const panelRef = useRef(null);
  const restoreRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  // ---- mount/unmount có animation đóng 150ms
  useEffect(() => {
    if (open) {
      setMounted(true);
      setState("open");
      return;
    }
    if (!mounted) return;
    setState("closing");
    const t = setTimeout(() => setMounted(false), 150);
    return () => clearTimeout(t);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = useCallback(() => onOpenChange?.(false), [onOpenChange]);

  // ---- mở: nhớ focus cũ, khoá cuộn, inert nền
  useEffect(() => {
    if (!mounted || !open) return;
    restoreRef.current = document.activeElement;

    const root = document.documentElement;
    // +padding bằng bề rộng thanh cuộn để trang không nhảy ngang khi thanh cuộn mất
    const sbw = window.innerWidth - root.clientWidth;
    root.classList.add("ui-scroll-locked");
    if (sbw > 0) root.style.paddingRight = `${sbw}px`;

    // nền: inert mọi con của body trừ portal. inert tự lo cả focus lẫn screen reader,
    // nên KHÔNG đặt aria-hidden (Chrome chặn aria-hidden trên ancestor đang giữ focus).
    const portal = document.getElementById("ui-dialog-portal");
    const siblings = Array.from(document.body.children).filter((el) => el !== portal);
    siblings.forEach((el) => {
      el.inert = true;
    });

    // focus: initialFocus → [data-autofocus] → focusable đầu → panel.
    // [data-autofocus] phải đứng TRƯỚC focusable đầu, nếu không dialog mở ra là
    // focus rơi vào nút X ở góc — sai việc, và người dùng phải Tab mới tới nút chính.
    const panel = panelRef.current;
    const target =
      (initialFocus && panel?.querySelector(initialFocus)) ||
      panel?.querySelector("[data-autofocus]") ||
      focusable(panel)[0] ||
      panel;
    target?.focus({ preventScroll: true });

    return () => {
      siblings.forEach((el) => {
        el.inert = false;
      });
      root.classList.remove("ui-scroll-locked");
      root.style.paddingRight = "";
      const back = restoreRef.current;
      if (back && typeof back.focus === "function" && back.isConnected) {
        back.focus({ preventScroll: true });
      }
    };
  }, [mounted, open, initialFocus]);

  // ---- bàn phím: Escape đóng, Tab quẩn trong dialog
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && closeOnEscape) {
        e.stopPropagation();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const list = focusable(panel);
      if (list.length === 0) {
        e.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      // wrap ở hai đầu: Tab ở phần tử cuối → về đầu; Shift+Tab ở đầu → về cuối
      if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, close, closeOnEscape]);

  if (!mounted) return null;

  const content = (
    <div className="ui-dlg-root" data-state={state} data-slot="dialog">
      <div
        className="ui-dlg-overlay"
        data-slot="dialog-overlay"
        aria-hidden="true"
        onClick={closeOnBackdrop ? close : undefined}
      />
      <div
        className="ui-dlg-content"
        data-slot="dialog-content"
        // bấm vào vùng đệm quanh panel cũng là "bấm ra ngoài"
        onClick={(e) => {
          if (closeOnBackdrop && e.target === e.currentTarget) close();
        }}
      >
        <div
          ref={panelRef}
          className="ui-dlg"
          data-slot="dialog-panel"
          data-size={size}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={description ? descId : undefined}
          tabIndex={-1}
        >
          {showClose && (
            <button
              type="button"
              className="ui-dlg__close"
              data-slot="dialog-close"
              onClick={close}
              aria-label="Đóng"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
          {(title || description) && (
            <div className="ui-dlg__header" data-slot="dialog-header">
              {title && (
                <h2 className="ui-dlg__title" data-slot="dialog-title" id={titleId}>
                  {title}
                </h2>
              )}
              {description && (
                <p className="ui-dlg__desc" data-slot="dialog-description" id={descId}>
                  {description}
                </p>
              )}
            </div>
          )}
          {children && (
            <div className="ui-dlg__body" data-slot="dialog-body">
              {children}
            </div>
          )}
          {footer && (
            <div className="ui-dlg__footer" data-slot="dialog-footer">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // portal ra #ui-dialog-portal (tạo nếu chưa có) → dialog không bị `overflow:hidden`
  // hay `transform` của tổ tiên cắt mất, và z-index không bị stacking context nhốt lại.
  if (typeof document === "undefined") return content;
  let portal = document.getElementById("ui-dialog-portal");
  if (!portal) {
    portal = document.createElement("div");
    portal.id = "ui-dialog-portal";
    document.body.appendChild(portal);
  }
  return createPortal(content, portal);
}

export default Dialog;
