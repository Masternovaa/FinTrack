import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import useTransactions from "./hooks/useTransactions";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  // App owns the data. Anything that needs it receives it as props.
  const { transactions, addTransaction, updateTransaction, deleteTransaction } =
    useTransactions();

  return (
    <div className="app">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        {activePage === "dashboard" && (
          <Dashboard transactions={transactions} />
        )}
        {activePage === "transactions" && (
          <Transactions
            transactions={transactions}
            onAdd={addTransaction}
            onUpdate={updateTransaction}
            onDelete={deleteTransaction}
          />
        )}
      </main>
    </div>
  );
}

export default App;
