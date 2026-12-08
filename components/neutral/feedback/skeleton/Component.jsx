/* skeleton — React thuần. data-slot theo shadcn/ui `bases/base/ui/skeleton.tsx`
   (MIT, commit c666d3c) — bản gốc chỉ là 1 div có class; ở đây thêm shape + nhóm.

   Quy tắc a11y:
   - từng thanh skeleton: aria-hidden="true" — không có nội dung để đọc.
   - vùng chứa: aria-busy="true" + một câu sr-only "Đang tải…" để screen reader
     biết vì sao vùng này trống. Không đặt role="status" cho từng thanh (sẽ spam). */

export function Skeleton({ shape = "text", width, height, className = "", style, ...props }) {
  return (
    <span
      className={`ui-skel ${className}`.trim()}
      data-slot="skeleton"
      data-shape={shape}
      aria-hidden="true"
      style={{ ...(width ? { inlineSize: width } : null), ...(height ? { blockSize: height } : null), ...style }}
      {...props}
    />
  );
}

export function SkeletonLines({ lines = 3, className = "" }) {
  return (
    <div className={`ui-skel-lines ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} shape="text" />
      ))}
    </div>
  );
}

/** Vùng đang tải: bọc bất kỳ bố cục skeleton nào. `label` cho screen reader. */
export function SkeletonRegion({ label = "Đang tải…", busy = true, children, className = "" }) {
  return (
    <div
      className={`ui-skel-region ${className}`.trim()}
      data-slot="skeleton-region"
      aria-busy={busy ? "true" : undefined}
      aria-live={busy ? "polite" : undefined}
    >
      {busy && <span className="sr-only">{label}</span>}
      {children}
    </div>
  );
}

export default Skeleton;
