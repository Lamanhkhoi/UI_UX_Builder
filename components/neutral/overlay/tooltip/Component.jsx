/* tooltip — React thuần. data-slot theo shadcn/ui `bases/base/ui/tooltip.tsx`
   (MIT, commit c666d3c): tooltip, tooltip-trigger, tooltip-content.

   Quyết định a11y quan trọng:
   - `aria-describedby` chỉ gắn KHI tooltip đang hiện. Gắn vĩnh viễn thì screen reader
     đọc thêm cả câu mô tả mỗi lần focus, kể cả khi người dùng không cần.
   - Tooltip KHÔNG bẫy focus và KHÔNG tự nhận focus: nó là văn bản phụ, không phải dialog.
   - `pointer-events: none` (ở CSS) để rê chuột vào tooltip không làm mất hover.
   - Escape ẩn ngay (WCAG 1.4.13: nội dung hiện khi hover phải đóng được mà không di chuột). */

import { useCallback, useEffect, useId, useRef, useState } from "react";

const SHOW_DELAY = 400; // hover; focus thì hiện ngay
const HIDE_DELAY = 100;

export function Tooltip({ children, content, side = "top", delay = SHOW_DELAY, disabled = false }) {
  const [open, setOpen] = useState(false);
  const [resolvedSide, setResolvedSide] = useState(side);
  const anchorRef = useRef(null);
  const tipRef = useRef(null);
  const timers = useRef({ show: 0, hide: 0 });
  const id = useId();

  const clear = () => {
    clearTimeout(timers.current.show);
    clearTimeout(timers.current.hide);
  };

  const show = useCallback(
    (immediate = false) => {
      if (disabled) return;
      clear();
      if (immediate) setOpen(true);
      else timers.current.show = setTimeout(() => setOpen(true), delay);
    },
    [delay, disabled]
  );

  const hide = useCallback((immediate = false) => {
    clear();
    if (immediate) setOpen(false);
    else timers.current.hide = setTimeout(() => setOpen(false), HIDE_DELAY);
  }, []);

  useEffect(() => () => clear(), []);

  // Escape ẩn; và lật hướng nếu không đủ chỗ
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const anchor = anchorRef.current;
    const tip = tipRef.current;
    let next = side;
    if (anchor && tip) {
      const a = anchor.getBoundingClientRect();
      const t = tip.getBoundingClientRect();
      const room = { top: a.top, bottom: window.innerHeight - a.bottom, left: a.left, right: window.innerWidth - a.right };
      const need = { top: t.height + 8, bottom: t.height + 8, left: t.width + 8, right: t.width + 8 };
      if (room[side] < need[side]) {
        const order = { top: ["bottom", "right", "left"], bottom: ["top", "right", "left"], left: ["right", "top", "bottom"], right: ["left", "top", "bottom"] }[side] || [];
        next = order.find((s) => room[s] >= need[s]) || side;
      }
    }
    setResolvedSide(next);

    return () => document.removeEventListener("keydown", onKey);
  }, [open, side]);

  const trigger = (
    <span
      ref={anchorRef}
      className="ui-tip-anchor"
      data-slot="tooltip"
      onMouseEnter={() => show()}
      onMouseLeave={() => hide()}
      onFocus={() => show(true)}   // bàn phím: hiện ngay, không chờ 400ms
      onBlur={() => hide(true)}
      onPointerDown={() => hide(true)} // bấm thì tooltip phải biến ngay, đừng che nút
    >
      {typeof children === "function"
        ? children({ "aria-describedby": open ? id : undefined })
        : children}
      {open && (
        <span
          ref={tipRef}
          role="tooltip"
          id={id}
          className="ui-tip"
          data-slot="tooltip-content"
          data-side={resolvedSide}
        >
          {content}
        </span>
      )}
    </span>
  );

  return trigger;
}

export default Tooltip;
