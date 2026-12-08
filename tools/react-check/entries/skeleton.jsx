import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/feedback/skeleton/styles.css";
import "@repo/components/neutral/data-display/card/styles.css";
import { Skeleton, SkeletonLines, SkeletonRegion } from "@repo/components/neutral/feedback/skeleton/Component.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ padding: 24, display: "grid", gap: 24 }}>
      <SkeletonRegion label="Đang tải công thức…">
        <div className="ui-card" aria-busy="true">
          <div className="ui-card__media" style={{ padding: 0 }}>
            <Skeleton shape="media" style={{ borderRadius: 0 }} />
          </div>
          <div className="ui-card__body">
            <Skeleton shape="title" width="80%" />
            <SkeletonLines lines={3} />
          </div>
        </div>
      </SkeletonRegion>

      <div style={{ display: "grid", gap: 10 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Skeleton shape="circle" width={36} />
            <div style={{ flex: 1, display: "grid", gap: 6 }}>
              <Skeleton width="45%" />
              <Skeleton width="75%" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </StrictMode>
);
