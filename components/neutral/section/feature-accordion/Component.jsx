// feature-accordion — bản React, không phụ thuộc thư viện.
// Dùng:
//   <FeatureAccordion heading="Dự án chạy đều..." features={[
//     { id: "plan", title: "Lên kế hoạch", description: "...", tone: "var(--bg-inverse)", snippet: <MyCard /> }, ...]} />
// `snippet` là ReactNode bất kỳ, nằm giữa thẻ màu. Có sẵn <FaShell>, <FaItem>, <FaMeter> để dựng nhanh.
// CSS: styles.css cùng thư mục (biến vai trò từ colors/neutral-ink/tokens.css).
// Ý tưởng từ 21stdev/dot-matrix-feature-accordion (repo không có license) — TỰ VIẾT LẠI, bỏ canvas chấm bi,
// thêm nút tạm dừng (WCAG 2.2.2), mặc định 6s/mục thay vì 1.85s.
import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./styles.css";

const PANEL_TAU = 70; // ms
const SNIPPET_OUT = 140; // ms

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

/* ---- khối dựng snippet ---- */
export const FaShell = ({ children }) => <div className="fa-shell">{children}</div>;
export const FaChip = ({ children }) => <span className="fa-chip">{children}</span>;
export function FaItem({ badge, title, meta, value }) {
  return (
    <div className="fa-item">
      <span className="fa-disc">{badge}</span>
      <div>
        <b>{title}</b>
        <small>{meta}</small>
      </div>
      {value != null ? <em>{value}</em> : null}
    </div>
  );
}
/** Thanh đầy dần mỗi lần snippet xuất hiện: render 0%, 2 frame sau mới đặt giá trị. */
export function FaMeter({ value }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => (inner = requestAnimationFrame(() => setOn(true))));
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);
  return (
    <div className="fa-meter">
      <i style={{ width: (on ? value : 0) + "%" }} />
    </div>
  );
}

const IconPause = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M4 2.5v9M10 2.5v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const IconPlay = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M4 2.5 11 7 4 11.5Z" fill="currentColor" />
  </svg>
);

export default function FeatureAccordion({ heading, features, interval = 6000, autoPlay = true, className = "" }) {
  const count = features.length;
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0); // snippet trễ hơn `active` đúng bằng thời gian ra
  const [snippetOut, setSnippetOut] = useState(false);
  const [userPaused, setUserPaused] = useState(!autoPlay);
  const [hovering, setHovering] = useState(false);
  const [kbFocus, setKbFocus] = useState(false);

  const rootRef = useRef(null);
  const listRef = useRef(null);
  const rowRefs = useRef([]);
  const btnRefs = useRef([]);
  const panelRef = useRef(null);
  const barRef = useRef(null);
  const elapsed = useRef(0);
  const visible = useRef(true);

  // Reduced motion: mặc định tạm dừng (người dùng vẫn bấm "Tự chạy" được).
  useEffect(() => {
    if (reduced) setUserPaused(true);
  }, [reduced]);

  const select = useCallback(
    (i) => {
      elapsed.current = 0;
      setActive(((i % count) + count) % count);
    },
    [count],
  );

  // Snippet: ra hết rồi mới vào.
  useEffect(() => {
    if (shown === active) return;
    if (reduced) {
      setShown(active);
      return;
    }
    setSnippetOut(true);
    const t = setTimeout(() => {
      setShown(active);
      setSnippetOut(false);
    }, SNIPPET_OUT);
    return () => clearTimeout(t);
  }, [active, shown, reduced]);

  // Tạm dừng khi ra khỏi màn hình.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Tự chuyển + thanh thời gian: 1 vòng rAF, ghi thẳng vào DOM, không re-render mỗi frame.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const paused = userPaused || hovering || kbFocus;
    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      const p = paused || !visible.current || document.hidden;
      if (!p) elapsed.current += dt;
      if (barRef.current) barRef.current.style.width = p ? "0%" : (Math.min(1, elapsed.current / interval) * 100).toFixed(2) + "%";
      if (!p && elapsed.current >= interval) {
        elapsed.current = 0;
        setActive((a) => (a + 1) % count);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [userPaused, hovering, kbFocus, interval, count]);

  // Panel đuổi theo hàng đang mở: mỗi frame đọc vị trí thật, tiến 1 - e^(-dt/τ), ổn định thì dừng.
  const cur = useRef({ top: -1, h: 0 });
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const list = listRef.current;
    if (!panel || !list) return;
    const c = cur.current;
    const changedAt = performance.now();
    let raf = 0;
    let last = changedAt;
    const run = (now) => {
      raf = 0;
      const row = rowRefs.current[active];
      if (!row) return;
      const top = row.offsetTop;
      const h = row.offsetHeight;
      const dt = Math.min(64, now - last);
      last = now;
      if (c.top < 0 || reduced) {
        c.top = top;
        c.h = h;
      } else {
        const k = 1 - Math.exp(-dt / PANEL_TAU);
        c.top += (top - c.top) * k;
        c.h += (h - c.h) * k;
        if (Math.abs(top - c.top) < 0.05) c.top = top;
        if (Math.abs(h - c.h) < 0.05) c.h = h;
      }
      panel.style.transform = "translateY(" + c.top.toFixed(2) + "px)";
      panel.style.height = c.h.toFixed(2) + "px";
      if (!(c.top === top && c.h === h && now - changedAt > 500)) raf = requestAnimationFrame(run);
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(run);
    };
    run(performance.now());
    const ro = new ResizeObserver(wake);
    ro.observe(list);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active, reduced]);

  const onKeyDown = (e) => {
    const map = { ArrowDown: 1, ArrowUp: -1, Home: "first", End: "last" };
    if (!(e.key in map)) return;
    e.preventDefault();
    const btns = btnRefs.current;
    const at = btns.indexOf(document.activeElement);
    const d = map[e.key];
    const next = d === "first" ? 0 : d === "last" ? btns.length - 1 : (Math.max(0, at) + d + btns.length) % btns.length;
    btns[next] && btns[next].focus();
  };

  return (
    <section ref={rootRef} className={"fa " + className}>
      <div className="fa-grid">
        <div className="fa-head">
          <h2 className="fa-title">{heading}</h2>
          <button
            className="fa-pause"
            type="button"
            onClick={() => {
              elapsed.current = 0;
              setUserPaused((p) => !p);
            }}
          >
            {userPaused ? <IconPlay /> : <IconPause />}
            {userPaused ? "Tự chạy" : "Tạm dừng"}
          </button>
        </div>

        <div
          ref={listRef}
          className="fa-list"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            elapsed.current = 0;
            setHovering(false);
          }}
          onBlur={(e) => {
            if (e.currentTarget.contains(e.relatedTarget)) return;
            elapsed.current = 0;
            setKbFocus(false);
          }}
          onKeyDown={onKeyDown}
        >
          <div ref={panelRef} className="fa-panel" aria-hidden="true">
            <div ref={barRef} className="fa-bar" />
          </div>
          {features.map((f, i) => {
            const isActive = i === active;
            return (
              <div
                key={f.id}
                ref={(el) => (rowRefs.current[i] = el)}
                className="fa-row"
                data-active={isActive ? "" : undefined}
                data-before-active={i + 1 === active ? "" : undefined}
              >
                <button
                  ref={(el) => (btnRefs.current[i] = el)}
                  className="fa-btn"
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={"fa-d-" + f.id}
                  onPointerEnter={(e) => e.pointerType === "mouse" && select(i)}
                  onClick={() => select(i)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) setKbFocus(true);
                    select(i);
                  }}
                >
                  <span className="fa-name">{f.title}</span>
                  <span className="fa-desc" id={"fa-d-" + f.id}>
                    <span>
                      <p>{f.description}</p>
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Thẻ chỉ minh hoạ, thông tin đã có trong mô tả → aria-hidden */}
        <div className="fa-card" aria-hidden="true" style={{ "--fa-tone": features[active] ? features[active].tone : undefined }}>
          <div className={"fa-snippet" + (snippetOut ? " is-out" : "")}>
            <Fragment key={features[shown] && features[shown].id}>{features[shown] && features[shown].snippet}</Fragment>
          </div>
        </div>
      </div>
    </section>
  );
}
