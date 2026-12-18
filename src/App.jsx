import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";

function App() {
  // STATE: remembers which page is currently shown.
  // When setActivePage is called, React re-renders App with the new value.
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="app">
      {/* We pass data (activePage) and a function (onNavigate) down as props.
          The Sidebar calls onNavigate when a menu item is clicked,
          which changes the state here in App. */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        {/* Conditional rendering: show only the page that is active */}
        {activePage === "dashboard" && <Dashboard />}
        {activePage === "transactions" && <Transactions />}
      </main>
    </div>
  );
}

export default App;
