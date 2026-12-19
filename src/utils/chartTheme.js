// SVG charts need real color values, so these mirror our CSS palette.
export const COLORS = {
  incomeStart: "#22C55E",
  incomeEnd: "#15803D",
  expenseStart: "#EF4444",
  expenseEnd: "#B91C1C",
  text: "#94A3B8",
  light: "#D1D5DB",
  grid: "rgba(209, 213, 219, 0.12)",
};

// Pie slices use blues and greys to stay inside the palette
export const CATEGORY_COLORS = [
  "#2563EB",
  "#60A5FA",
  "#1E40AF",
  "#D1D5DB",
  "#94A3B8",
  "#38BDF8",
  "#6366F1",
  "#475569",
];

export const tooltipStyle = {
  contentStyle: {
    background: "#101827",
    border: "1px solid rgba(209, 213, 219, 0.16)",
    borderRadius: 10,
    boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
  },
  itemStyle: { color: "#F8FAFC" },
  labelStyle: { color: "#D1D5DB" },
};

// Skip chart animations for users who prefer reduced motion
export const chartAnimation = !window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
