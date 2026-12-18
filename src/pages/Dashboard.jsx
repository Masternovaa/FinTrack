import SummaryCard from "../components/SummaryCard";
import { formatCurrency } from "../utils/formatters";

function Dashboard() {
  // TEMPORARY values so we can see the layout.
  // In Stage 4 these will be calculated from real transactions.
  return (
    <div>
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Your financial overview</p>
      </header>

      <section className="summary-grid">
        <SummaryCard
          title="Total Balance"
          amount={formatCurrency(12500000)}
          variant="balance"
        />
        <SummaryCard
          title="Total Income"
          amount={formatCurrency(18000000)}
          variant="income"
        />
        <SummaryCard
          title="Total Expenses"
          amount={formatCurrency(5500000)}
          variant="expense"
        />
      </section>

      <section className="panel">
        <h2>Monthly Summary</h2>
        <p className="placeholder">Coming in Stage 4</p>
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
