import { formatCurrency, formatMonth } from "../utils/formatters";

// Receives the already-calculated monthly data and only displays it.
// Components that just display data are the easiest kind to understand.
function MonthlySummary({ months }) {
  if (months.length === 0) {
    return (
      <p className="placeholder">
        No data yet. Add a transaction to see your monthly summary.
      </p>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="transaction-table monthly-table">
        <thead>
          <tr>
            <th>Month</th>
            <th className="align-right">Income</th>
            <th className="align-right">Expenses</th>
            <th className="align-right">Net</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m) => (
            <tr key={m.month}>
              <td>{formatMonth(m.month)}</td>
              <td className="align-right amount income">
                {formatCurrency(m.income)}
              </td>
              <td className="align-right amount expense">
                {formatCurrency(m.expenses)}
              </td>
              {/* Net is green if positive (saved money), red if negative (overspent) */}
              <td
                className={`align-right amount ${m.net >= 0 ? "income" : "expense"}`}
              >
                {formatCurrency(m.net)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MonthlySummary;
