// Chart colors live in one place so both charts match.
// SVG charts need real color values (hex), not CSS variables.
export const COLORS = {
  income: "#22c55e",
  expense: "#ef4444",
  text: "#8b92a5",
  grid: "#2a2f3d",
};

// Colors for the pie slices (one per category)
export const CATEGORY_COLORS = [
  "#6366f1",
  "#f59e0b",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
  "#a855f7",
  "#f97316",
  "#14b8a6",
];

// Dark styling for the hover tooltip popup
export const tooltipStyle = {
  contentStyle: {
    background: "#1f2330",
    border: "1px solid #2a2f3d",
    borderRadius: 8,
  },
  itemStyle: { color: "#e8eaf0" },
  labelStyle: { color: "#e8eaf0" },
};
