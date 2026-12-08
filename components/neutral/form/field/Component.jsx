// field — bản React, không phụ thuộc Radix/Tailwind.
// Ý tưởng từ shadcn/ui (MIT, commit c666d3c: field.tsx + input.tsx) — viết lại.
//
// Dùng:
//   <Field label="Tên công thức" hint="Tối đa 60 ký tự" required>
//     <Input placeholder="Phở bò Hà Nội" />
//   </Field>
//   <Field label="Email" error="Email chưa đúng định dạng">
//     <Input type="email" defaultValue="abc@" aria-invalid />
//   </Field>
//
// Quan hệ ARIA được nối tự động: label → htmlFor, hint/error → aria-describedby,
// lỗi → aria-invalid + role="alert". Không tự viết lại ở nơi dùng.
import { createContext, useContext, useId } from "react";

const FieldCtx = createContext(null);

export function Field({ label, hint, error, required = false, disabled = false, id, className = "", children }) {
  const auto = useId();
  const fieldId = id ?? `f-${auto}`;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const invalid = Boolean(error);

  const ctx = {
    id: fieldId,
    describedBy: [hint ? hintId : null, invalid ? errorId : null].filter(Boolean).join(" ") || undefined,
    invalid,
    required,
    disabled,
  };

  return (
    <FieldCtx.Provider value={ctx}>
      <div
        className={`ui-field ${className}`.trim()}
        data-invalid={invalid ? "true" : "false"}
        data-disabled={disabled ? "true" : "false"}
      >
        <label className="ui-field__label" htmlFor={fieldId}>
          {label}
          {required && (
            <>
              <span className="ui-field__req" aria-hidden="true">*</span>
              <span className="sr-only">(bắt buộc)</span>
            </>
          )}
        </label>

        {children}

        {hint && !invalid && (
          <p className="ui-field__hint" id={hintId}>{hint}</p>
        )}
        {invalid && (
          <p className="ui-field__error" id={errorId} role="alert">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" /><path d="M12 8v5m0 3.5v.5" />
            </svg>
            {error}
          </p>
        )}
      </div>
    </FieldCtx.Provider>
  );
}

export function Input({ className = "", ...props }) {
  const ctx = useContext(FieldCtx);
  return (
    <input
      id={ctx?.id}
      aria-describedby={ctx?.describedBy}
      aria-invalid={ctx?.invalid || undefined}
      aria-required={ctx?.required || undefined}
      disabled={ctx?.disabled || props.disabled}
      className={`ui-field__control ${className}`.trim()}
      {...props}
    />
  );
}

export function Textarea({ className = "", rows = 4, ...props }) {
  const ctx = useContext(FieldCtx);
  return (
    <textarea
      id={ctx?.id}
      rows={rows}
      aria-describedby={ctx?.describedBy}
      aria-invalid={ctx?.invalid || undefined}
      aria-required={ctx?.required || undefined}
      disabled={ctx?.disabled || props.disabled}
      className={`ui-field__control ${className}`.trim()}
      {...props}
    />
  );
}

export default Field;
