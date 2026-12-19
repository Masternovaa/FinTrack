import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  formatCurrency,
  formatCompact,
  formatMonthShort,
} from "../utils/formatters";
import { COLORS, tooltipStyle } from "../utils/chartTheme";

// Receives the monthly summary (newest first) and draws a grouped bar chart.
function IncomeExpenseChart({ months }) {
  if (months.length === 0) {
    return <p className="placeholder">No data yet.</p>;
  }

  // Charts read left to right, so we want the OLDEST month first.
  // We copy with [...months] before reversing, so we don't change the original.
  const data = [...months].reverse().map((m) => ({
    label: formatMonthShort(m.month),
    Income: m.income,
    Expenses: m.expenses,
  }));

  return (
    // ResponsiveContainer makes the chart fill its parent's width.
    // The parent needs a height, which is set by height={300} here.
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid stroke={COLORS.grid} vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: COLORS.text, fontSize: 12 }}
          stroke={COLORS.grid}
        />
        <YAxis
          tickFormatter={formatCompact}
          tick={{ fill: COLORS.text, fontSize: 12 }}
          stroke={COLORS.grid}
        />
        <Tooltip
          {...tooltipStyle}
          formatter={(value) => formatCurrency(value)}
          cursor={{ fill: "rgba(255,255,255,0.05)" }}
        />
        <Legend
          formatter={(name) => <span style={{ color: "#e8eaf0" }}>{name}</span>}
        />
        {/* dataKey must match the property names we created in "data" above */}
        <Bar dataKey="Income" fill={COLORS.income} radius={[4, 4, 0, 0]} />
        <Bar dataKey="Expenses" fill={COLORS.expense} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default IncomeExpenseChart;
