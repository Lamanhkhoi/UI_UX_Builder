/* dropdown-menu — React thuần, không Radix/Base UI.
   API lấy từ shadcn/ui `bases/base/ui/dropdown-menu.tsx` (MIT, commit c666d3c):
   data-slot="dropdown-menu{-trigger,-content,-item,-label,-separator,-shortcut}".

   Bàn phím (đây là phần người ta hay bỏ sót):
   ArrowDown/Up di chuyển · Home/End nhảy đầu/cuối · Escape đóng + trả focus về trigger
   · Tab đóng (menu không phải form, không nên nhốt Tab như dialog)
   · gõ ký tự để nhảy tới item khớp (typeahead)

   Điều KHÔNG làm: portal. Menu nằm absolute trong .ui-menu-anchor, nên nếu tổ tiên có
   `overflow: hidden` thì menu bị cắt — xem README mục Pitfalls để biết khi nào phải portal. */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

const MenuCtx = createContext(null);

// module-level: chỉ một menu mở tại một thời điểm. Không có nó, mở menu thứ hai
// để menu thứ nhất lơ lửng (lỗi gặp thật khi test 2 menu cạnh nhau).
let closeOpenMenu = null;

export function DropdownMenu({ trigger, children, align = "start", label, portal = false }) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState("bottom");
  const [pos, setPos] = useState(null); // chỉ dùng khi portal: {top, left}
  const anchorRef = useRef(null);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const typeahead = useRef({ text: "", at: 0 });
  const menuId = useId();
  const triggerId = useId();

  const items = () =>
    Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])') || []);

  const focusItem = (index) => {
    const list = items();
    if (!list.length) return;
    const i = (index + list.length) % list.length;
    list[i].focus();
  };

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  // 1 menu/lúc: mở menu này thì đóng menu khác đang mở
  useEffect(() => {
    if (!open) return;
    const closeMe = () => setOpen(false);
    if (closeOpenMenu && closeOpenMenu !== closeMe) closeOpenMenu();
    closeOpenMenu = closeMe;
    return () => {
      if (closeOpenMenu === closeMe) closeOpenMenu = null;
    };
  }, [open]);

  // portal: menu nằm fixed trong body → phải tự tính toạ độ và cập nhật khi cuộn/đổi cỡ.
  // (không portal thì menu nằm trong anchor, cuộn là trôi → đóng luôn.)
  const updatePos = useCallback(() => {
    const t = triggerRef.current;
    const m = menuRef.current;
    if (!t || !m) return;
    const r = t.getBoundingClientRect();
    const mw = m.offsetWidth;
    const mh = m.offsetHeight;
    const gap = 6;
    const margin = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let top = r.bottom + gap;
    if (top + mh > vh - margin && r.top - gap - mh >= margin) top = r.top - gap - mh;

    // align end: mép phải menu thẳng mép phải trigger; sau đó kẹp vào viewport
    let left = align === "end" ? r.right - mw : r.left;
    left = Math.min(Math.max(margin, left), Math.max(margin, vw - mw - margin));

    setPos({ top: Math.round(top), left: Math.round(left) });
  }, [align]);

  // mở: focus item đầu; đo xem có đủ chỗ phía dưới không
  useLayoutEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const triggerEl = triggerRef.current;
    if (!menu || !triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const needed = menu.offsetHeight + 12;
    setPlacement(window.innerHeight - rect.bottom < needed && rect.top > needed ? "top" : "bottom");
    if (portal) updatePos();
    focusItem(0);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // bấm ngoài / cuộn trang / đổi kích thước thì đóng
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!anchorRef.current?.contains(e.target)) close(false);
    };
    const onScroll = (e) => {
      if (menuRef.current?.contains(e.target)) return; // cuộn bên trong menu thì giữ
      if (portal) {
        // portal: menu fixed → phải tính lại toạ độ, nếu không sẽ lơ lửng sai chỗ
        updatePos();
        return;
      }
      // absolute: menu nằm TRONG .ui-menu-anchor nên cuộn gì cũng dính trigger.
      // Không đóng ở đây — bản trước đóng và đã tự gây bug: focus() vào item làm
      // container overflow:hidden tự cuộn → scroll → menu đóng ngay khi vừa mở.
    };
    const onResize = () => (portal ? updatePos() : undefined);
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const onMenuKeyDown = (e) => {
    const list = items();
    const index = list.indexOf(document.activeElement);
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); focusItem(index + 1); break;
      case "ArrowUp": e.preventDefault(); focusItem(index - 1); break;
      case "Home": e.preventDefault(); focusItem(0); break;
      case "End": e.preventDefault(); focusItem(list.length - 1); break;
      case "Escape": e.preventDefault(); close(); break;
      case "Tab": close(false); break;
      case "Enter":
      case " ":
        if (document.activeElement?.getAttribute("role") === "menuitem") {
          e.preventDefault();
          document.activeElement.click();
        }
        break;
      default: {
        // typeahead: gõ nhanh nhiều ký tự trong 600ms thì nối thành một từ
        if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) break;
        const now = Date.now();
        const buf = typeahead.current;
        buf.text = now - buf.at > 600 ? e.key : buf.text + e.key;
        buf.at = now;
        const q = buf.text.toLowerCase();
        const hit = list.findIndex((el) => (el.textContent || "").trim().toLowerCase().startsWith(q));
        if (hit >= 0) focusItem(hit);
      }
    }
  };

  const triggerProps = {
    ref: triggerRef,
    id: triggerId,
    "aria-haspopup": "menu",
    "aria-expanded": open,
    "aria-controls": open ? menuId : undefined,
    "data-slot": "dropdown-menu-trigger",
    onClick: () => setOpen((v) => !v),
    onKeyDown: (e) => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
    },
  };

  // menu node: dùng chung cho cả 2 chế độ
  const menuNode = open && (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-labelledby={triggerId}
      aria-label={label}
      tabIndex={-1}
      className="ui-menu"
      data-slot="dropdown-menu-content"
      data-align={align}
      data-placement={placement}
      data-portal={portal ? "true" : undefined}
      // portal: fixed + toạ độ tính từ trigger. Không portal: CSS absolute như cũ.
      style={portal && pos ? { top: pos.top, left: pos.left } : undefined}
      onKeyDown={onMenuKeyDown}
    >
      <MenuCtx.Provider value={{ close }}>{children}</MenuCtx.Provider>
    </div>
  );

  return (
    <span className="ui-menu-anchor" ref={anchorRef} data-slot="dropdown-menu">
      {typeof trigger === "function" ? trigger(triggerProps, open) : trigger}
      {/* portal: thoát khỏi tổ tiên có overflow:hidden/transform. Không portal mặc định
          để code dễ đọc và để anchor giữ menu khi cuộn. */}
      {open && portal ? createPortal(menuNode, document.body) : menuNode}
    </span>
  );
}

export function DropdownMenuItem({ children, shortcut, tone, disabled, onSelect, ...rest }) {
  const ctx = useContext(MenuCtx);
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      className="ui-menu__item"
      data-slot="dropdown-menu-item"
      data-tone={tone}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        ctx?.close();
      }}
      {...rest}
    >
      <span>{children}</span>
      {shortcut && (
        <span className="ui-menu__shortcut" aria-hidden="true">
          {shortcut}
        </span>
      )}
    </button>
  );
}

export function DropdownMenuLabel({ children }) {
  return (
    <div className="ui-menu__label" data-slot="dropdown-menu-label">
      {children}
    </div>
  );
}

export function DropdownMenuSeparator() {
  return <div className="ui-menu__sep" role="separator" data-slot="dropdown-menu-separator" />;
}

export default DropdownMenu;
