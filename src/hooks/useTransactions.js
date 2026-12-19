import { useState, useEffect } from "react";
import { sampleTransactions } from "../data/sampleTransactions";
import { loadFromStorage, saveToStorage } from "../utils/storage";

// The name (key) our data is saved under in the browser.
const STORAGE_KEY = "fintrack-transactions";

function useTransactions() {
  // LAZY INITIAL STATE: when we pass a function to useState, React runs it
  // only once, on the first render, and uses the result as the starting value.
  // First visit: nothing is saved yet, so we start with the sample data.
  // Later visits: we get back whatever the user had saved.
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage(STORAGE_KEY, sampleTransactions),
  );

  // useEffect runs AFTER React shows the screen, and again whenever
  // something in the [dependency list] changes. Here it runs every time
  // "transactions" changes, so every add, edit, or delete is saved
  // automatically. We don't need to remember to save in each function.
  useEffect(() => {
    saveToStorage(STORAGE_KEY, transactions);
  }, [transactions]);

  function addTransaction(data) {
    const newTransaction = { ...data, id: Date.now() };
    setTransactions((current) => [newTransaction, ...current]);
  }

  function updateTransaction(id, data) {
    setTransactions((current) =>
      current.map((t) => (t.id === id ? { ...t, ...data } : t)),
    );
  }

  function deleteTransaction(id) {
    setTransactions((current) => current.filter((t) => t.id !== id));
  }

  return { transactions, addTransaction, updateTransaction, deleteTransaction };
}

export default useTransactions;
