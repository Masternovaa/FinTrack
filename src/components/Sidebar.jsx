// A simple list of menu items. Keeping it as data means adding
// a new menu item later is just adding one line here.
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "transactions", label: "Transactions", icon: "💸" },
];

// Props are the inputs of a component. Here we destructure them:
// activePage -> which item to highlight
// onNavigate -> function to call when an item is clicked
function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-mark">F</span>
        <div>
          Fin<span>Track</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {/* .map() turns each item in the array into a button */}
        {navItems.map((item) => (
          <button
            key={item.id} /* React needs a unique key for list items */
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
