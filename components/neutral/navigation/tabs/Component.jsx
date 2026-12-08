/* tabs — React thuần. data-slot theo shadcn/ui `bases/base/ui/tabs.tsx`
   (MIT, commit c666d3c): tabs, tabs-list, tabs-trigger, tabs-content.

   ARIA tabs pattern đầy đủ:
   - tablist / tab / tabpanel, mỗi tab aria-controls tới panel của nó
   - roving tabindex: chỉ tab đang chọn có tabIndex 0, còn lại -1 → Tab vào tablist
     chỉ dừng 1 lần, sau đó mũi tên mới di chuyển (đây là điểm hay bị làm sai:
     để mọi tab tabIndex=0 thì Tab phải bấm N lần mới qua khỏi dải tab)
   - ArrowLeft/Right, Home/End; "automatic activation" — mũi tên chọn luôn
   - panel nhận tabIndex=0 để người dùng bàn phím cuộn/đọc nội dung dài

   RTL: chiều mũi tên đảo khi phần tử gốc có dir="rtl" — đọc từ computed style,
   không đoán từ thuộc tính cha. */

import { createContext, useContext, useId, useRef, useState } from "react";

const TabsCtx = createContext(null);

export function Tabs({ defaultValue, value: controlled, onValueChange, variant = "default", children }) {
  const [internal, setInternal] = useState(defaultValue);
  const value = controlled !== undefined ? controlled : internal;
  const baseId = useId();
  const listRef = useRef(null);

  const setValue = (v) => {
    if (controlled === undefined) setInternal(v);
    onValueChange?.(v);
  };

  const triggers = () =>
    Array.from(listRef.current?.querySelectorAll('[role="tab"]:not([disabled])') || []);

  const move = (dir) => {
    const list = triggers();
    if (!list.length) return;
    const i = list.findIndex((el) => el.getAttribute("aria-selected") === "true");
    const next = list[(i + dir + list.length) % list.length];
    setValue(next.dataset.value);
    next.focus();
  };

  const onKeyDown = (e) => {
    const rtl =
      listRef.current && getComputedStyle(listRef.current).direction === "rtl";
    switch (e.key) {
      case "ArrowRight": e.preventDefault(); move(rtl ? -1 : 1); break;
      case "ArrowLeft": e.preventDefault(); move(rtl ? 1 : -1); break;
      case "Home": {
        e.preventDefault();
        const list = triggers();
        if (list[0]) { setValue(list[0].dataset.value); list[0].focus(); }
        break;
      }
      case "End": {
        e.preventDefault();
        const list = triggers();
        const last = list[list.length - 1];
        if (last) { setValue(last.dataset.value); last.focus(); }
        break;
      }
      default:
        break;
    }
  };

  return (
    <TabsCtx.Provider value={{ value, setValue, baseId, variant, listRef, onKeyDown }}>
      <div className="ui-tabs" data-slot="tabs" data-variant={variant}>
        {children}
      </div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ children, "aria-label": ariaLabel = "Các mục" }) {
  const ctx = useContext(TabsCtx);
  return (
    <div
      ref={ctx.listRef}
      role="tablist"
      aria-label={ariaLabel}
      className="ui-tabs__list"
      data-slot="tabs-list"
      onKeyDown={ctx.onKeyDown}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, disabled }) {
  const ctx = useContext(TabsCtx);
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${ctx.baseId}-tab-${value}`}
      aria-controls={`${ctx.baseId}-panel-${value}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      data-value={value}
      disabled={disabled}
      className="ui-tabs__tab"
      data-slot="tabs-trigger"
      onClick={() => ctx.setValue(value)}
    >
      {children}
    </button>
  );
}

export function TabsPanel({ value, children }) {
  const ctx = useContext(TabsCtx);
  const selected = ctx.value === value;
  return (
    <div
      role="tabpanel"
      id={`${ctx.baseId}-panel-${value}`}
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      tabIndex={0}
      hidden={!selected}
      className="ui-tabs__panel"
      data-slot="tabs-content"
    >
      {selected ? children : null}
    </div>
  );
}

export default Tabs;
