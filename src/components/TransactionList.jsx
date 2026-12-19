import { formatCurrency, formatDate } from "../utils/formatters";

function TransactionList({ transactions, onEdit, onDelete, removingId }) {
  // Empty state: shown when there is nothing to display
  if (transactions.length === 0) {
    return (
      <p className="placeholder">
        No transactions yet. Add your first one above!
      </p>
    );
  }

  // Newest date first. We copy the array with [...] before sorting,
  // because .sort() changes the array it is called on, and we must
  // never change props or state directly.
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    // This wrapper lets the table scroll sideways on small screens
    <div className="table-wrapper">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Date</th>
            <th>Type</th>
            <th className="align-right">Amount</th>
            <th className="align-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((t) => (
            <tr
              key={t.id}
              className={t.id === removingId ? "row-removing" : ""}
            >
              <td>{t.description}</td>
              <td>{t.category}</td>
              <td>{formatDate(t.date)}</td>
              <td>
                <span className={`badge ${t.type}`}>{t.type}</span>
              </td>
              <td className={`align-right amount ${t.type}`}>
                {t.type === "income" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </td>
              <td className="align-right">
                <button className="btn btn-small" onClick={() => onEdit(t)}>
                  Edit
                </button>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(t.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
