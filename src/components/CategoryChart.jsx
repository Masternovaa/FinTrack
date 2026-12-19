import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "../utils/formatters";
import { CATEGORY_COLORS, tooltipStyle } from "../utils/chartTheme";

// Receives data like [{ name: "Housing", value: 5000000 }, ...]
function CategoryChart({ data }) {
  if (data.length === 0) {
    return <p className="placeholder">No expenses yet.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        {/* innerRadius makes the pie a donut. Each slice gets its own Cell color. */}
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={100}
          stroke="none"
        >
          {data.map((entry, index) => (
            <Cell
              key={entry.name}
              // % wraps around: after the last color, we start again from the first
              fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip
          {...tooltipStyle}
          formatter={(value) => formatCurrency(value)}
        />
        <Legend
          formatter={(name) => <span style={{ color: "#e8eaf0" }}>{name}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default CategoryChart;
