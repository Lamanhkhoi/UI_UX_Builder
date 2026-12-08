// score-gauge — bản React, không phụ thuộc Tailwind/shadcn.
// Dùng: <ScoreGauge value={9} label="Rõ ràng" note="..." />
// Màu lấy từ tokens.css của colors/navy-lime-white.
// CSS: chép khối <style> của demo.html cùng thư mục (các class .metric / .gauge).
import { useEffect, useState } from "react";

const SIZES = { sm: 96, md: 112, lg: 144 };
const STROKE = 8;
const R = 50 - STROKE / 2;
const CIRC = 2 * Math.PI * R; // 289.0265

function toneFor(value, max) {
  const p = value / max;
  if (p >= 0.8) return "good";
  if (p >= 0.5) return "warn";
  return "bad";
}

export function ScoreGauge({
  value,
  max = 10,
  label,
  size = "md",
  tone = "auto",
  note,
  tip,
  state = "ready",
}) {
  const px = SIZES[size] ?? SIZES.md;
  const resolved = tone === "auto" ? toneFor(value, max) : tone;
  const p = Math.max(0, Math.min(1, value / max));
  const [offset, setOffset] = useState(-CIRC); // bắt đầu rỗng

  useEffect(() => {
    // bỏ animation khi người dùng bật giảm chuyển động
    const reduce =
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = -CIRC * (1 - p);
    if (reduce) return setOffset(next);
    const id = setTimeout(() => setOffset(next), 80); // 80ms: đủ để transition bắt đầu sau paint
    return () => clearTimeout(id);
  }, [p]);

  if (state === "loading") {
    return (
      <div className="metric" aria-busy="true">
        <p className="metric__label">{label}</p>
        <div
          aria-hidden="true"
          style={{
            width: px,
            height: px,
            margin: "0 auto",
            borderRadius: "50%",
            border: `8px solid var(--border)`,
            borderTopColor: "var(--color-steel)",
            animation: "sg-spin 900ms linear infinite",
          }}
        />
        <p className="metric__note" role="status">
          Đang chấm điểm…
        </p>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="metric">
        <p className="metric__label">{label}</p>
        <div
          aria-hidden="true"
          style={{
            width: px,
            height: px,
            margin: "0 auto",
            borderRadius: "50%",
            border: "1px dashed var(--border)",
            display: "grid",
            placeContent: "center",
            color: "var(--text-muted)",
          }}
        >
          —
        </div>
        <p className="metric__note">{note ?? "Chưa có dữ liệu."}</p>
      </div>
    );
  }

  return (
    <div className="metric" style={{ ["--tone"]: `var(--color-${toneVar(resolved)})` }}>
      <p className="metric__label">{label}</p>
      <div className="gauge" role="img" aria-label={`${label}: ${value} trên ${max}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="50" cy="50" r={R} fill="none" strokeWidth={STROKE} stroke="var(--border)" />
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            strokeWidth={STROKE}
            strokeLinecap="round"
            stroke="currentColor"
            strokeDasharray={CIRC}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 700ms cubic-bezier(.22,1,.36,1)" }}
          />
        </svg>
        <div className="gauge__value" aria-hidden="true">
          <b>{value}</b>
          <span>/{max}</span>
        </div>
      </div>
      {note && <p className="metric__note">{note}</p>}
      {tip && value / max < 0.7 && <p className="metric__tip">{tip}</p>}
      <style>{`@keyframes sg-spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function toneVar(t) {
  if (t === "good") return "lime-deep";
  if (t === "warn") return "warning";
  if (t === "bad") return "danger";
  return "navy";
}

export default ScoreGauge;
