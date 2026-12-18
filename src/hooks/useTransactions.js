import { useState } from "react";
import { sampleTransactions } from "../data/sampleTransactions";

// A custom hook is just a function whose name starts with "use"
// and that uses other hooks inside. It lets us keep data logic
// out of the components.
function useTransactions() {
  const [transactions, setTransactions] = useState(sampleTransactions);

  // ADD: put a new transaction at the start of the list.
  // Date.now() gives a unique number we use as the id.
  function addTransaction(data) {
    const newTransaction = { ...data, id: Date.now() };
    // We pass a function to setTransactions so React gives us the
    // latest list ("current"). We never modify state directly.
    setTransactions((current) => [newTransaction, ...current]);
  }

  // UPDATE: .map() builds a new list; the matching item is replaced
  // with a merged copy, all others stay the same.
  function updateTransaction(id, data) {
    setTransactions((current) =>
      current.map((t) => (t.id === id ? { ...t, ...data } : t)),
    );
  }

  // DELETE: .filter() keeps every transaction EXCEPT the one with this id.
  function deleteTransaction(id) {
    setTransactions((current) => current.filter((t) => t.id !== id));
  }

  return { transactions, addTransaction, updateTransaction, deleteTransaction };
}

export default useTransactions;
