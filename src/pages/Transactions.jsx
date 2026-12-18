import { useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

function Transactions({ transactions, onAdd, onUpdate, onDelete }) {
  // null = we are adding a new transaction.
  // An object = we are editing that transaction.
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Called by the form when the user submits.
  function handleSubmit(data) {
    if (editingTransaction) {
      onUpdate(editingTransaction.id, data);
      setEditingTransaction(null); // go back to "add" mode
    } else {
      onAdd(data);
    }
  }

  function handleEdit(transaction) {
    setEditingTransaction(transaction);
    // The form is at the top, so scroll up to it (helpful on mobile)
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    // window.confirm shows a simple "OK / Cancel" popup
    if (!window.confirm("Delete this transaction?")) return;

    onDelete(id);
    // If we were editing the deleted item, leave edit mode
    if (editingTransaction && editingTransaction.id === id) {
      setEditingTransaction(null);
    }
  }

  return (
    <div>
      <header className="page-header">
        <h1>Transactions</h1>
        <p>Add, edit, and review your transactions</p>
      </header>

      <section className="panel">
        <h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>
        {/* The "key" trick: when the key changes, React throws away the old
            form and creates a fresh one. This makes the form start with the
            values of the transaction being edited (or empty for a new one). */}
        <TransactionForm
          key={editingTransaction ? editingTransaction.id : "new"}
          editingTransaction={editingTransaction}
          onSubmit={handleSubmit}
          onCancel={() => setEditingTransaction(null)}
        />
      </section>

      <section className="panel">
        <h2>Transaction History</h2>
        <TransactionList
          transactions={transactions}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
}

export default Transactions;
