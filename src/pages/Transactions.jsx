import { useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import ConfirmModal from "../components/ConfirmModal";
import Toast from "../components/Toast";

function Transactions({ transactions, onAdd, onUpdate, onDelete }) {
  const [editingTransaction, setEditingTransaction] = useState(null);

  // NEW state for the polish stage:
  const [pendingDelete, setPendingDelete] = useState(null); // transaction waiting for confirmation
  const [removingId, setRemovingId] = useState(null); // row currently playing its exit animation
  const [toast, setToast] = useState(null); // { id, message } or null

  // The id changes every time, so React shows a fresh toast (and fresh timers)
  function showToast(message) {
    setToast({ id: Date.now(), message });
  }

  function handleSubmit(data) {
    if (editingTransaction) {
      onUpdate(editingTransaction.id, data);
      setEditingTransaction(null);
      showToast("Transaction updated");
    } else {
      onAdd(data);
      showToast("Transaction added");
    }
  }

  function handleEdit(transaction) {
    setEditingTransaction(transaction);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Step 1: the Delete button only OPENS the modal. Nothing is deleted yet.
  function handleDelete(id) {
    const transaction = transactions.find((t) => t.id === id);
    setPendingDelete(transaction);
  }

  // Step 2: the user confirmed. Close the modal, play the row animation,
  // and delete for real once the animation (220ms) has finished.
  function confirmDelete() {
    const id = pendingDelete.id;
    setPendingDelete(null);
    setRemovingId(id);

    setTimeout(() => {
      onDelete(id);
      setRemovingId(null);
      if (editingTransaction && editingTransaction.id === id) {
        setEditingTransaction(null);
      }
      showToast("Transaction deleted");
    }, 220);
  }

  return (
    <div>
      <header className="page-header">
        <h1>Transactions</h1>
        <p>Add, edit, and review your transactions</p>
      </header>

      <section className="panel">
        <h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>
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
          removingId={removingId}
        />
      </section>

      {/* Conditional rendering: these exist only while their state has a value */}
      {pendingDelete && (
        <ConfirmModal
          transaction={pendingDelete}
          onCancel={() => setPendingDelete(null)}
          onConfirm={confirmDelete}
        />
      )}

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default Transactions;
