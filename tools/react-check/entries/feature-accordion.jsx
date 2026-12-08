import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import FeatureAccordion, { FaShell, FaItem, FaMeter, FaChip } from "@repo/components/neutral/section/feature-accordion/Component.jsx";

const features = [
  { id: "plan", title: "Lên kế hoạch", tone: "var(--bg-inverse)", description: "Chia dự án thành từng mốc có hạn chót rõ ràng.",
    snippet: (<><FaChip>3 mốc trong tháng 12</FaChip><FaShell><FaItem badge="12" title="Bàn giao bản thiết kế" meta="Thứ Sáu · 17:00" /></FaShell></>) },
  { id: "assign", title: "Giao việc", tone: "var(--text-muted)", description: "Mỗi việc có một người chịu trách nhiệm.",
    snippet: (<FaShell><FaItem badge="NA" title="Nguyễn An" meta="Nhận việc · 2 phút trước" value="3 việc" /></FaShell>) },
  { id: "track", title: "Theo dõi tiến độ", tone: "var(--border-strong)", description: "Một con số cho biết dự án đang ở đâu.",
    snippet: (<FaShell><FaItem badge="%" title="Website Lumen" meta="Còn 6 ngày" value="64%" /><FaMeter value={64} /></FaShell>) },
];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FeatureAccordion heading="Dự án chạy đều, kể cả khi bạn bận việc khác." features={features} interval={2000} />
  </StrictMode>,
);
