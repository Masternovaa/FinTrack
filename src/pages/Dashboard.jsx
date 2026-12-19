import { useMemo } from "react";
import SummaryCard from "../components/SummaryCard";
import MonthlySummary from "../components/MonthlySummary";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import CategoryChart from "../components/CategoryChart";
import { formatCurrency } from "../utils/formatters";
import {
  calculateTotals,
  getMonthlySummary,
  getExpensesByCategory,
} from "../utils/calculations";

function Dashboard({ transactions }) {
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);
  const months = useMemo(() => getMonthlySummary(transactions), [transactions]);
  const categoryData = useMemo(
    () => getExpensesByCategory(transactions),
    [transactions],
  );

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
          <IncomeExpenseChart months={months} />
        </div>
        <div className="panel">
          <h2>Expenses by Category</h2>
          <CategoryChart data={categoryData} />
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
