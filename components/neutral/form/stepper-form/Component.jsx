// stepper-form — form nhiều bước, bản React, không phụ thuộc thư viện.
// Dùng:
//   <StepperForm checkEmail={async (email) => (await api.exists(email)) ? "Email đã có tài khoản" : ""}
//                onSubmit={async (values) => api.signup(values)} />
// onSubmit: resolve = xong; throw new Error("…") = hiện thông báo lỗi đó.
// CSS: styles.css cùng thư mục (biến vai trò từ colors/neutral-ink/tokens.css).
// Ý tưởng từ 21stdev/cascade-signup-form (repo không có license) — TỰ VIẾT LẠI, sửa regex mật khẩu cho tiếng Việt.
import { useEffect, useId, useRef, useState } from "react";
import "./styles.css";

/* ================= Logic thuần (export để test riêng) ================= */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Unicode: \p{Lu} nhận "Đ", "Ấ"; [^\p{L}\p{N}] không coi "à", "ẹ" là ký hiệu.
export function checks(pw) {
  return {
    length: [...pw].length >= 8,
    cases: /\p{Lu}/u.test(pw) && /\p{Ll}/u.test(pw),
    number: /\p{N}/u.test(pw),
    symbol: /[^\p{L}\p{N}]/u.test(pw),
  };
}
export function strength(pw) {
  if (!pw) return 0;
  const c = checks(pw);
  let s = Math.max(1, Object.values(c).filter(Boolean).length);
  if ([...pw].length >= 14 && s >= 3) s = 4;
  if (!c.length) s = Math.min(s, 1);
  return s;
}
export const LEVELS = ["", "Yếu", "Trung bình", "Khá", "Mạnh"];
const LEVEL_COLOR = ["", "var(--danger)", "var(--text-muted)", "var(--text)", "var(--success)"];
export function validateStep(step, v) {
  const e = {};
  if (step === 0) {
    e.name = v.name.trim().length < 2 ? "Cho mình biết họ tên của bạn" : "";
    e.email = !v.email.trim() ? "Cần email để gửi link xác nhận" : EMAIL_RE.test(v.email.trim()) ? "" : "Email chưa đúng dạng, ví dụ ten@example.com";
  } else if (step === 1) {
    e.password = !v.password ? "Đặt một mật khẩu" : strength(v.password) < 3 ? "Mật khẩu còn yếu: xem các mục bên dưới" : "";
    e.confirm = !v.confirm ? "Nhập lại mật khẩu một lần nữa" : v.confirm !== v.password ? "Hai mật khẩu chưa khớp" : "";
  } else {
    e.role = v.role ? "" : "Chọn vai trò gần với bạn nhất";
    e.terms = v.terms ? "" : "Cần đồng ý điều khoản để tiếp tục";
  }
  return e;
}

const STEPS = ["Tài khoản", "Bảo mật", "Hồ sơ"];
const RULES = [
  ["length", "Từ 8 ký tự"],
  ["cases", "Có chữ hoa và thường"],
  ["number", "Có chữ số"],
  ["symbol", "Có ký hiệu (!@#…)"],
];

const Tick = ({ size = 12, w = 2.4 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path pathLength={1} d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Alert = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <circle cx="7" cy="7" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M7 3.8v3.6M7 9.6v.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const Arrow = ({ back }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d={back ? "M14.5 9h-11m0 0 4-4m-4 4 4 4" : "M3.5 9h11m0 0-4-4m4 4-4 4"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Eye = ({ on }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M1.5 9S4.2 3.75 9 3.75 16.5 9 16.5 9 13.8 14.25 9 14.25 1.5 9 1.5 9Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="9" cy="9" r="2.25" stroke="currentColor" strokeWidth="1.5" />
    {on && <path d="M3 15 15 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
  </svg>
);

export default function StepperForm({
  title = "Tạo tài khoản",
  subtitle = "Ba bước ngắn, không cần thẻ thanh toán.",
  roles = ["Thiết kế", "Lập trình", "Quản lý", "Sinh viên", "Khác"],
  checkEmail,
  onSubmit,
  className = "",
}) {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState("fwd");
  const [v, setV] = useState({ name: "", email: "", password: "", confirm: "", role: "", terms: false });
  const [touched, setTouched] = useState({});
  const [shake, setShake] = useState(0);
  const [showPw, setShowPw] = useState(false);
  const [taken, setTaken] = useState("");
  const [checking, setChecking] = useState(false);
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [done, setDone] = useState(false);
  const [say, setSay] = useState("");
  const formRef = useRef(null);
  const doneRef = useRef(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => (alive.current = false);
  }, []);
  useEffect(() => {
    if (done && doneRef.current) doneRef.current.focus();
  }, [done]);

  const errs = validateStep(step, v);
  if (step === 0 && !errs.email && taken) errs.email = taken;
  const showErr = (k) => (touched[k] ? errs[k] || "" : "");
  const set = (k, val) => {
    setV((o) => ({ ...o, [k]: val }));
    if (k === "email") setTaken("");
    setFail("");
  };
  const touch = (k) => setTouched((t) => ({ ...t, [k]: true }));

  const probeEmail = async () => {
    touch("email");
    const e = v.email.trim();
    if (!checkEmail || !EMAIL_RE.test(e)) return "";
    setChecking(true);
    try {
      const msg = await checkEmail(e);
      if (alive.current) setTaken(msg);
      return msg;
    } finally {
      if (alive.current) setChecking(false);
    }
  };

  // Focus sau khi DOM của bước mới đã có. Nhận MẢNG selector, thử lần lượt:
  // querySelector("a, b") trả phần tử đứng trước trong DOM, KHÔNG theo thứ tự ưu tiên → không dùng dấu phẩy.
  const focusLater = (selectors) =>
    requestAnimationFrame(() => {
      const root = formRef.current;
      if (!root) return;
      for (const sel of [].concat(selectors)) {
        const el = root.querySelector(sel);
        if (el) return el.focus();
      }
    });

  const next = async () => {
    const keys = Object.keys(errs);
    setTouched((t) => ({ ...t, ...Object.fromEntries(keys.map((k) => [k, true])) }));
    let e = errs;
    if (step === 0 && !errs.email && checkEmail) {
      const m = await probeEmail();
      if (m) e = { ...errs, email: m };
    }
    const bad = keys.filter((k) => e[k]);
    if (bad.length) {
      setShake((s) => s + 1); // xen kẽ class is-shake / is-shake-b → đổi tên animation → chạy lại, KHÔNG remount input
      setSay(bad.map((k) => e[k]).join(". "));
      focusLater('[name="' + bad[0] + '"]');
      return;
    }
    if (step < 2) {
      setDir("fwd");
      setStep(step + 1);
      setSay("Bước " + (step + 2) + " trên 3, " + STEPS[step + 1]);
      focusLater([".sf-pane input:checked", ".sf-pane input"]); // nhóm radio: mục đang chọn trước
      return;
    }
    setSending(true);
    try {
      if (onSubmit) await onSubmit(v);
      if (alive.current) setDone(true);
    } catch (err) {
      if (alive.current) setFail((err && err.message) || "Có lỗi xảy ra, bạn thử lại nhé.");
    } finally {
      if (alive.current) setSending(false);
    }
  };

  const back = () => {
    setDir("back");
    setStep((s) => Math.max(0, s - 1));
  };

  const field = (k, label, i, extra = {}) => {
    const err = showErr(k);
    const good = touched[k] && !errs[k] && !!v[k] && !(k === "email" && checking);
    const isPw = k === "password" || k === "confirm";
    return (
      <div
        className={"sf-f" + (err && shake ? (shake % 2 ? " is-shake" : " is-shake-b") : "")}
        key={k}
        data-bad={err ? "" : undefined}
        data-good={good && k !== "password" ? "" : undefined}
        style={{ "--i": i }}
      >
        <input
          className="sf-in"
          id={uid + k}
          name={k}
          placeholder=" "
          type={isPw ? (showPw ? "text" : "password") : extra.type || "text"}
          autoComplete={extra.auto}
          value={v[k]}
          aria-invalid={!!err}
          aria-describedby={err ? uid + k + "-e" : k === "password" ? uid + "rules" : undefined}
          onChange={(e) => set(k, e.target.value)}
          onBlur={(e) => {
            if (!e.target.isConnected) return; // ô vừa bị gỡ khi chuyển bước: bỏ qua
            k === "email" ? void probeEmail() : touch(k);
          }}
        />
        <label className="sf-lab" htmlFor={uid + k}>
          {label}
        </label>
        {k === "email" && checking && <span className="sf-spin" aria-hidden="true" />}
        {good && k !== "password" && (
          <span className="sf-tick" aria-hidden="true">
            <Tick />
          </span>
        )}
        {k === "password" && (
          <button type="button" className="sf-eye" aria-label={showPw ? "Ẩn mật khẩu" : "Hiện mật khẩu"} aria-pressed={showPw} onClick={() => setShowPw((s) => !s)}>
            <Eye on={showPw} />
          </button>
        )}
        {err && (
          <p className="sf-msg" id={uid + k + "-e"}>
            <Alert />
            {err}
          </p>
        )}
      </div>
    );
  };

  const s = strength(v.password);
  const c = checks(v.password);
  const first = v.name.trim().split(" ").pop(); // tên gọi tiếng Việt là chữ cuối

  return (
    <div className={"sf " + className}>
      <form
        ref={formRef}
        className="sf-card"
        noValidate
        aria-labelledby={uid + "h"}
        onSubmit={(e) => {
          e.preventDefault();
          if (!sending && !done) void next();
        }}
      >
        {done ? (
          <div className="sf-done">
            <span className="sf-badge" aria-hidden="true">
              <svg width="38" height="38" viewBox="0 0 16 16" fill="none">
                <path pathLength={1} d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 id={uid + "h"} ref={doneRef} tabIndex={-1}>
              Chào {first}!
            </h3>
            <p>Đã gửi link xác nhận tới {v.email.trim()}.</p>
          </div>
        ) : (
          <>
            <div className="sf-top">
              <span>Bước {step + 1}/3</span>
              <span>
                Đã có tài khoản? <a href="#signin">Đăng nhập</a>
              </span>
            </div>
            <h2 className="sf-h" id={uid + "h"}>
              {title}
            </h2>
            <p className="sf-sub">{subtitle}</p>
            <ol className="sf-steps" aria-label="Tiến trình">
              {STEPS.map((name, i) => (
                <li key={name}>
                  <span className="sf-step" data-state={i < step ? "done" : i === step ? "now" : "next"} aria-current={i === step ? "step" : undefined}>
                    <span className="sf-dot">{i < step ? <Tick size={13} /> : i + 1}</span>
                    <span className="sf-step-label">{name}</span>
                  </span>
                  {i < STEPS.length - 1 && (
                    <span className="sf-rail" data-on={i < step ? "" : undefined} aria-hidden="true">
                      <i />
                    </span>
                  )}
                </li>
              ))}
            </ol>

            <div className="sf-pane" key={step} data-dir={dir}>
              {step === 0 && (
                <>
                  {field("name", "Họ và tên", 0, { auto: "name" })}
                  {field("email", "Email công việc", 1, { type: "email", auto: "email" })}
                </>
              )}
              {step === 1 && (
                <>
                  <div style={{ "--i": 0 }}>
                    {field("password", "Mật khẩu", 0, { auto: "new-password" })}
                    <div className="sf-meter" aria-hidden="true" style={{ "--sf-c": LEVEL_COLOR[s] || "var(--text-muted)" }}>
                      <div className="sf-bars">
                        {[1, 2, 3, 4].map((n) => (
                          <i key={n} style={{ "--k": n, "--on": s >= n ? 1 : 0 }} />
                        ))}
                      </div>
                      <span className="sf-level">{LEVELS[s]}</span>
                    </div>
                    <ul className="sf-rules" id={uid + "rules"} aria-label={"Độ mạnh mật khẩu: " + (LEVELS[s] || "chưa nhập")}>
                      {RULES.map(([k, t]) => (
                        <li key={k} data-ok={c[k] ? "" : undefined}>
                          <i>
                            <Tick size={9} w={2.6} />
                          </i>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {field("confirm", "Nhập lại mật khẩu", 1, { auto: "new-password" })}
                </>
              )}
              {step === 2 && (
                <>
                  <fieldset className="sf-fs" style={{ "--i": 0 }} aria-describedby={showErr("role") ? uid + "role-e" : undefined}>
                    <legend className="sf-legend">Bạn làm công việc gì?</legend>
                    <div className="sf-roles">
                      {roles.map((r) => (
                        <label key={r} className="sf-role">
                          <input
                            type="radio"
                            name="role"
                            value={r}
                            checked={v.role === r}
                            onChange={() => {
                              set("role", r);
                              touch("role");
                            }}
                          />
                          <span>{r}</span>
                        </label>
                      ))}
                    </div>
                    {showErr("role") && (
                      <p className="sf-msg" id={uid + "role-e"}>
                        <Alert />
                        {showErr("role")}
                      </p>
                    )}
                  </fieldset>
                  <div style={{ "--i": 1 }}>
                    <label className="sf-check" data-bad={showErr("terms") ? "" : undefined}>
                      <input
                        type="checkbox"
                        name="terms"
                        checked={v.terms}
                        aria-invalid={!!showErr("terms")}
                        aria-describedby={showErr("terms") ? uid + "terms-e" : undefined}
                        onChange={(e) => {
                          set("terms", e.target.checked);
                          touch("terms");
                        }}
                      />
                      <span className="sf-box" aria-hidden="true">
                        <Tick size={12} w={2.6} />
                      </span>
                      <span>
                        Tôi đồng ý với <a href="#terms">Điều khoản</a> và <a href="#privacy">Chính sách bảo mật</a>.
                      </span>
                    </label>
                    {showErr("terms") && (
                      <p className="sf-msg" id={uid + "terms-e"}>
                        <Alert />
                        {showErr("terms")}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            {fail && (
              <p className="sf-err" role="alert">
                {fail}
              </p>
            )}

            <div className="sf-nav">
              {step > 0 && (
                <button type="button" className="sf-back" onClick={back} aria-label="Quay lại">
                  <Arrow back />
                </button>
              )}
              <button type="submit" className="sf-btn" disabled={sending || (checking && step === 0)} aria-busy={sending || undefined}>
                {sending ? (
                  <>
                    <span className="sf-ring" aria-hidden="true" />
                    Đang tạo tài khoản
                  </>
                ) : (
                  <>
                    {step < 2 ? "Tiếp tục" : "Tạo tài khoản"}
                    <Arrow />
                  </>
                )}
              </button>
            </div>
          </>
        )}
        <span className="sf-sr" aria-live="polite">
          {say}
        </span>
      </form>
    </div>
  );
}
