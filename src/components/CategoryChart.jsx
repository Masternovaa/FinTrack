import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "../utils/formatters";
import {
  COLORS,
  CATEGORY_COLORS,
  tooltipStyle,
  chartAnimation,
} from "../utils/chartTheme";

function CategoryChart({ data }) {
  if (data.length === 0) {
    return <p className="placeholder">No expenses yet.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          stroke="none"
          isAnimationActive={chartAnimation}
          animationDuration={600}
        >
          {data.map((entry, index) => (
            <Cell
              key={entry.name}
              fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip
          {...tooltipStyle}
          formatter={(value) => formatCurrency(value)}
        />
        <Legend
          formatter={(name) => (
            <span style={{ color: COLORS.light }}>{name}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default CategoryChart;
