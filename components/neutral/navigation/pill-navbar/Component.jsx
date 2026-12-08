// pill-navbar — bản React, KHÔNG cần GSAP hay Tailwind.
// Dùng:
//   import PillNavbar from "./PillNavbar";   // đổi tên file Component.jsx tuỳ dự án
//   <PillNavbar brand="Lumen" items={[{ label: "Trang chủ", href: "/" }, ...]} current={0}
//               cta={{ label: "Liên hệ", href: "/lien-he" }} />
// CSS: styles.css cùng thư mục (màu lấy từ biến vai trò trong colors/neutral-ink/tokens.css).
// Ý tưởng từ 21stdev/ink-pill-navbar (repo không có license) — TỰ VIẾT LẠI, không phải code gốc.
import { useCallback, useEffect, useId, useRef, useState } from "react";
import "./styles.css";

const ease = {
  out3: (t) => 1 - Math.pow(1 - t, 3),
  in3: (t) => t * t * t,
  backOut: (c) => (t) => 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2),
  backInOut: (s) => (t) => {
    const c = s * 1.525;
    return t < 0.5
      ? (Math.pow(2 * t, 2) * ((c + 1) * 2 * t - c)) / 2
      : (Math.pow(2 * t - 2, 2) * ((c + 1) * (2 * t - 2) + c) + 2) / 2;
  },
};

// Mép phía đang đi tới DẪN (0.36s, chậm dần), mép kia ĐUỔI (0.72s, ghì rồi vượt) → pill giãn khi chạy.
export function edgeTimes(from, to) {
  if (!from) return { left: 0.42, right: 0.42 };
  return to.left > from.left ? { left: 0.72, right: 0.36 } : { left: 0.36, right: 0.72 };
}
const edgeEase = (d) => (d > 0.5 ? ease.backInOut(1.3) : ease.out3);

export function clipFor(l, r, total) {
  const a = Math.max(0, l);
  const b = Math.max(0, total - r);
  return "inset(0px " + b.toFixed(2) + "px 0px " + a.toFixed(2) + "px round 999px)";
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function Word({ label }) {
  return (
    <span className="pn-word" aria-hidden="true">
      {Array.from(label.normalize("NFC")).map((ch, i) => {
        const c = ch === " " ? "\u00A0" : ch;
        return (
          <span key={i} className="pn-ch" style={{ "--c": i }}>
            <span>{c}</span>
            <span>{c}</span>
          </span>
        );
      })}
    </span>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PillNavbar({ items, brand, brandHref = "/", current = -1, cta, label = "Điều hướng chính", className = "" }) {
  const [hot, setHot] = useState(-1);
  const [focused, setFocused] = useState(-1);
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const sheetId = useId();

  const rowRef = useRef(null);
  const inkRef = useRef(null);
  const toggleRef = useRef(null);
  const links = useRef([]);
  const boxes = useRef([]);
  const total = useRef(0);
  const last = useRef(null);
  const edge = useRef({ l: 0, r: 0, raf: {} });

  // Đo 1 lần + khi resize + khi font tải xong. Lúc animate chỉ đọc số đã cache.
  useEffect(() => {
    const measure = () => {
      boxes.current = links.current.map((a) => (a ? { left: a.offsetLeft, width: a.offsetWidth } : { left: 0, width: 0 }));
      total.current = rowRef.current ? rowRef.current.offsetWidth : 0;
    };
    const ro = new ResizeObserver(measure);
    if (rowRef.current) ro.observe(rowRef.current);
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    const raf = edge.current.raf;
    return () => {
      ro.disconnect();
      Object.values(raf).forEach(cancelAnimationFrame);
    };
  }, [items.length]);

  const paint = useCallback(() => {
    if (inkRef.current) inkRef.current.style.clipPath = clipFor(edge.current.l, edge.current.r, total.current);
  }, []);

  // Tween bằng rAF; mốc thời gian lấy từ frame đầu tiên (tránh t âm).
  const tween = useCallback(
    (key, to, dur, fn) => {
      const e = edge.current;
      cancelAnimationFrame(e.raf[key]);
      const from = e[key];
      let start = null;
      const step = (now) => {
        if (start === null) start = now;
        const t = Math.min(1, (now - start) / (dur * 1000));
        e[key] = from + (to - from) * fn(t);
        paint();
        if (t < 1) e.raf[key] = requestAnimationFrame(step);
      };
      e.raf[key] = requestAnimationFrame(step);
    },
    [paint],
  );

  const moveTo = (i) => {
    const to = boxes.current[i];
    if (!to) return;
    setHot(i);
    const e = edge.current;
    const from = last.current;
    if (!from) e.l = e.r = to.left + to.width / 2; // đi từ ngoài vào: bung ra từ tâm mục
    if (reduced) {
      e.l = to.left;
      e.r = to.left + to.width;
      paint();
    } else {
      const t = edgeTimes(from, to);
      tween("l", to.left, t.left, from ? edgeEase(t.left) : ease.backOut(1.6));
      tween("r", to.left + to.width, t.right, from ? edgeEase(t.right) : ease.backOut(1.6));
    }
    last.current = to;
  };

  const leave = () => {
    setHot(-1);
    const to = last.current;
    last.current = null;
    if (!to) return;
    const mid = to.left + to.width / 2;
    if (reduced) {
      edge.current.l = edge.current.r = mid;
      paint();
      return;
    }
    tween("l", mid, 0.4, ease.in3);
    tween("r", mid, 0.4, ease.in3);
  };

  const press = () => {
    const ink = inkRef.current;
    if (reduced || !ink) return;
    ink.classList.remove("is-pressed");
    void ink.offsetWidth; // reset animation để bấm liên tục vẫn chạy lại
    ink.classList.add("is-pressed");
  };

  // Escape đóng sheet mobile và trả focus về nút.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current && toggleRef.current.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const list = (inked) => (
    <ul className="pn-list" role={inked ? "presentation" : undefined}>
      {items.map((it, i) => (
        <li key={it.label + i} data-hot={hot === i ? "" : undefined} data-focus={inked && focused === i ? "" : undefined}>
          {inked ? (
            <span className="pn-link">
              <Word label={it.label} />
            </span>
          ) : (
            <a
              ref={(el) => (links.current[i] = el)}
              className="pn-link"
              href={it.href || "#"}
              aria-current={current === i ? "page" : undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && moveTo(i)}
              onFocus={() => {
                setFocused(i);
                moveTo(i);
              }}
              onBlur={(e) => {
                setFocused(-1);
                // Tab sang link kế bên: không co pill về tâm.
                if (!links.current.includes(e.relatedTarget)) leave();
              }}
              onPointerDown={press}
            >
              <Word label={it.label} />
              <span className="pn-sr">{it.label}</span>
              {current === i ? <span className="pn-dot" aria-hidden="true" /> : null}
            </a>
          )}
        </li>
      ))}
    </ul>
  );

  const sheetItems = cta ? items.concat([cta]) : items;

  return (
    <nav className={"pn " + className} aria-label={label}>
      <div className="pn-bar">
        {brand ? (
          <a className="pn-brand" href={brandHref}>
            {brand}
          </a>
        ) : null}
        <div
          ref={rowRef}
          className="pn-row"
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            const f = document.activeElement;
            const i = links.current.indexOf(f);
            if (i >= 0 && f.matches(":focus-visible")) moveTo(i);
            else leave();
          }}
        >
          {list(false)}
          <div ref={inkRef} className="pn-ink" aria-hidden="true">
            {list(true)}
          </div>
        </div>
        {cta ? (
          <a className="pn-cta" href={cta.href || "#"}>
            {cta.label}
            <span className="pn-arrow" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        ) : null}
        <button ref={toggleRef} className="pn-toggle" type="button" aria-expanded={open} aria-controls={sheetId} onClick={() => setOpen((o) => !o)}>
          <span className="pn-burger" aria-hidden="true">
            <i />
            <i />
          </span>
          Menu
        </button>
      </div>
      <div className="pn-sheet" id={sheetId} hidden={!open}>
        <ul>
          {sheetItems.map((it, i) => (
            <li key={it.label + i}>
              <a href={it.href || "#"} aria-current={current === i ? "page" : undefined} onClick={() => setOpen(false)}>
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
