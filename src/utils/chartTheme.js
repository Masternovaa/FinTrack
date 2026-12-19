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
// Each slice gets a [start, end] pair, used as a two-tone gradient.
// Order: orange, red, blue, white, grey, amber, teal, violet.
export const CATEGORY_GRADIENTS = [
  ["#F59E0B", "#B45309"], // orange
  ["#EF4444", "#B91C1C"], // red
  ["#3B82F6", "#1E3A8A"], // blue (brighter start, so it stands out from the background)
  ["#F8FAFC", "#CBD5E1"], // white
  ["#94A3B8", "#64748B"], // grey
  ["#FACC15", "#A16207"], // amber
  ["#14B8A6", "#0F766E"], // teal
  ["#A78BFA", "#6D28D9"], // violet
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
