import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "../utils/formatters";
import {
  CATEGORY_GRADIENTS,
  tooltipStyle,
  chartAnimation,
} from "../utils/chartTheme";

// Small helper: which gradient does slice number "index" use?
// % cycles back to the first color if there are more slices than colors.
function getGradient(index) {
  return CATEGORY_GRADIENTS[index % CATEGORY_GRADIENTS.length];
}

function CategoryChart({ data }) {
  if (data.length === 0) {
    return <p className="placeholder">No expenses yet.</p>;
  }

  // Needed for the percentage shown in the legend
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          {/* One SVG gradient per slice, named catGrad0, catGrad1, ... */}
          <defs>
            {data.map((entry, index) => {
              const [start, end] = getGradient(index);
              return (
                <linearGradient
                  key={entry.name}
                  id={`catGrad${index}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor={start} />
                  <stop offset="100%" stopColor={end} />
                </linearGradient>
              );
            })}
          </defs>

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
              <Cell key={entry.name} fill={`url(#catGrad${index})`} />
            ))}
          </Pie>
          <Tooltip
            {...tooltipStyle}
            formatter={(value) => formatCurrency(value)}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Our own legend: a normal HTML list, so it scrolls with the page */}
      <ul className="category-legend">
        {data.map((entry, index) => {
          const [start, end] = getGradient(index);
          return (
            <li key={entry.name}>
              <span
                className="legend-swatch"
                style={{
                  background: `linear-gradient(135deg, ${start}, ${end})`,
                }}
              />
              <span className="legend-name">{entry.name}</span>
              <span className="legend-percent">
                {Math.round((entry.value / total) * 100)}%
              </span>
              <span className="legend-value">
                {formatCurrency(entry.value)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CategoryChart;
