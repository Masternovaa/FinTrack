import { useMemo } from "react";
import SummaryCard from "../components/SummaryCard";
import MonthlySummary from "../components/MonthlySummary";
import { formatCurrency } from "../utils/formatters";
import { calculateTotals, getMonthlySummary } from "../utils/calculations";

// Dashboard now receives the transactions as a prop from App
function Dashboard({ transactions }) {
  // useMemo remembers the result of a calculation and only redoes it
  // when something in the [dependency list] changes. Here, the totals
  // are recalculated only when "transactions" changes, not on every render.
  // This is a useful (not required) optimization: with a long list,
  // it avoids repeating the same work for nothing.
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);
  const months = useMemo(() => getMonthlySummary(transactions), [transactions]);

  return (
    <div>
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Your financial overview</p>
      </header>

      <section className="summary-grid">
        <SummaryCard
          title="Total Balance"
          amount={formatCurrency(totals.balance)}
          variant="balance"
        />
        <SummaryCard
          title="Total Income"
          amount={formatCurrency(totals.income)}
          variant="income"
        />
        <SummaryCard
          title="Total Expenses"
          amount={formatCurrency(totals.expenses)}
          variant="expense"
        />
      </section>

      <section className="panel">
        <h2>Monthly Summary</h2>
        <MonthlySummary months={months} />
      </section>

      <section className="chart-grid">
        <div className="panel">
          <h2>Income vs Expenses</h2>
          <p className="placeholder">Chart coming in Stage 5</p>
        </div>
        <div className="panel">
          <h2>Expenses by Category</h2>
          <p className="placeholder">Chart coming in Stage 5</p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
