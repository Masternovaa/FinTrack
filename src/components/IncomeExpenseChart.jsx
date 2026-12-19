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
import { COLORS, tooltipStyle, chartAnimation } from "../utils/chartTheme";

function IncomeExpenseChart({ months }) {
  if (months.length === 0) {
    return <p className="placeholder">No data yet.</p>;
  }

  const data = [...months].reverse().map((m) => ({
    label: formatMonthShort(m.month),
    Income: m.income,
    Expenses: m.expenses,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        {/* <defs> declares reusable SVG gradients; bars reference them by id */}
        <defs>
          <linearGradient id="incomeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={COLORS.incomeStart} />
            <stop offset="100%" stopColor={COLORS.incomeEnd} />
          </linearGradient>
          <linearGradient id="expenseGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={COLORS.expenseStart} />
            <stop offset="100%" stopColor={COLORS.expenseEnd} />
          </linearGradient>
        </defs>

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
          cursor={{ fill: "rgba(248,250,252,0.05)" }}
        />
        <Legend
          formatter={(name) => (
            <span style={{ color: COLORS.light }}>{name}</span>
          )}
        />
        <Bar
          dataKey="Income"
          fill="url(#incomeGradient)"
          radius={[6, 6, 0, 0]}
          isAnimationActive={chartAnimation}
          animationDuration={600}
        />
        <Bar
          dataKey="Expenses"
          fill="url(#expenseGradient)"
          radius={[6, 6, 0, 0]}
          isAnimationActive={chartAnimation}
          animationDuration={600}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default IncomeExpenseChart;
