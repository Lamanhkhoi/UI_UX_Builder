// glass-menu — bản React, không phụ thuộc thư viện.
// Dùng:
//   <GlassMenu brand="Lumen" columns={[{ title: "Studio", links: [{ label: "Giới thiệu", href: "/gioi-thieu" }] }]}
//              cta={{ label: "Bắt đầu dự án", href: "/lien-he", note: "Phản hồi trong 1 ngày." }} />
// CSS: styles.css cùng thư mục (biến vai trò từ colors/neutral-ink/tokens.css).
// Ý tưởng từ 21stdev/frosted-glass-menu (repo không có license) — TỰ VIẾT LẠI, không phải code gốc.
import { useCallback, useEffect, useId, useRef, useState } from "react";
import "./styles.css";

const Mark = () => (
  <svg className="gm-mark" viewBox="0 0 36 36" aria-hidden="true">
    <path fill="currentColor" d="M16.4 2.1v14.3H2.1A16 16 0 0 1 16.4 2.1Zm3.2 0a16 16 0 0 1 14.3 14.3H19.6V2.1ZM2.1 19.6h14.3v14.3A16 16 0 0 1 2.1 19.6Zm17.5 0h14.3a16 16 0 0 1-14.3 14.3V19.6Z" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
);

export default function GlassMenu({
  brand = "Lumen",
  brandHref = "/",
  logo,
  columns = [],
  cta,
  footer,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  fixed = false,
  maxWidth = 880,
  closeOnNavigate = true,
  label = "Điều hướng chính",
  className = "",
}) {
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState; // dùng được cả controlled lẫn uncontrolled
  const cardRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const panelId = useId();

  const setOpen = useCallback(
    (next) => {
      if (openProp === undefined) setOpenState(next);
      onOpenChange && onOpenChange(next);
    },
    [openProp, onOpenChange],
  );

  // Escape đóng + trả focus về nút; bấm ra ngoài kính thì đóng.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current && toggleRef.current.focus();
    };
    const onDown = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, setOpen]);

  // inert đặt bằng attribute: React 18 chưa biết prop `inert` (React 19 thì biết), làm thế này chạy được cả hai.
  useEffect(() => {
    if (panelRef.current) panelRef.current.toggleAttribute("inert", !open);
  }, [open]);

  const onNavigate = () => closeOnNavigate && setOpen(false);
  let i = 0; // chỉ số stagger, CSS giới hạn tối đa 8

  return (
    <div
      className={"gm " + (open ? "gm-open" : "gm-closed") + (fixed ? " gm-fixed" : "") + (className ? " " + className : "")}
      style={{ "--gm-cols": columns.length, "--gm-max": typeof maxWidth === "number" ? maxWidth + "px" : maxWidth }}
    >
      <div className="gm-slot">
        <nav ref={cardRef} className="gm-card" aria-label={label}>
          <div className="gm-head">
            <a className="gm-logo" href={brandHref}>
              {logo ?? <Mark />}
              {brand}
            </a>
            <button ref={toggleRef} type="button" className="gm-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
              <span className="gm-word" aria-hidden="true">
                <span>Menu</span>
                <span>Đóng</span>
              </span>
              <span className="gm-icon" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="gm-sr">{open ? "Đóng menu" : "Mở menu"}</span>
            </button>
          </div>

          <div className="gm-fold">
            <div className="gm-fold-inner" id={panelId} ref={panelRef}>
              <div className="gm-body">
                {columns.map((col) => (
                  <div className="gm-col" key={col.title}>
                    <h2 className="gm-col-title gm-reveal" style={{ "--i": i++ }}>
                      {col.title}
                    </h2>
                    <ul className="gm-list">
                      {col.links.map((l) => (
                        <li key={l.label} className="gm-reveal" style={{ "--i": i++ }}>
                          <a
                            className="gm-link"
                            href={l.href || "#"}
                            aria-current={l.current ? "page" : undefined}
                            onClick={onNavigate}
                            {...(l.external ? { target: "_blank", rel: "noreferrer" } : null)}
                          >
                            <span className="gm-roll">
                              <span>{l.label}</span>
                              <span aria-hidden="true">{l.label}</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {cta ? (
                  <div className="gm-aside">
                    <a className="gm-cta gm-reveal" style={{ "--i": 2 }} href={cta.href} onClick={onNavigate}>
                      <span>{cta.label}</span>
                      <span className="gm-arrow" aria-hidden="true">
                        <Arrow />
                        <Arrow />
                      </span>
                    </a>
                    {cta.note ? (
                      <p className="gm-note gm-reveal" style={{ "--i": 3 }}>
                        {cta.note}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
              {footer ? (
                <div className="gm-foot gm-reveal" style={{ "--i": 8 }}>
                  {footer}
                </div>
              ) : null}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
