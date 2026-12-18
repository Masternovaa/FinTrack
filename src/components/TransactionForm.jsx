import { useState } from "react";
import { expenseCategories, incomeCategories } from "../data/categories";

// Today's date in the user's LOCAL time as "YYYY-MM-DD".
// ("en-CA" is just a locale that happens to use this format.)
function getToday() {
  return new Date().toLocaleDateString("en-CA");
}

function TransactionForm({ editingTransaction, onSubmit, onCancel }) {
  // Starting values: the edited transaction, or an empty "new" one.
  const initialValues = editingTransaction || {
    description: "",
    amount: "",
    type: "expense",
    category: expenseCategories[0],
    date: getToday(),
  };

  // One state object holds every field of the form ("controlled inputs":
  // React state is the single source of truth for what each input shows).
  const [formData, setFormData] = useState(initialValues);
  const [error, setError] = useState("");

  // Categories depend on the selected type
  const categories =
    formData.type === "income" ? incomeCategories : expenseCategories;

  // One handler for all text/number/date inputs. The input's "name"
  // attribute tells us which field of formData to update.
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  // When the type changes, the old category may not exist in the new list,
  // so we reset it to the first category of the new type.
  function handleTypeChange(event) {
    const newType = event.target.value;
    const newCategories =
      newType === "income" ? incomeCategories : expenseCategories;
    setFormData({ ...formData, type: newType, category: newCategories[0] });
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    // Simple validation
    if (formData.description.trim() === "") {
      setError("Please enter a description.");
      return;
    }
    if (Number(formData.amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    setError("");
    onSubmit({
      description: formData.description.trim(),
      amount: Number(formData.amount), // inputs give text, we need a number
      type: formData.type,
      category: formData.category,
      date: formData.date,
    });

    // After adding (not editing), clear the form for the next entry.
    // After editing, the parent switches back to "add" mode and the
    // key change creates a fresh form automatically.
    if (!editingTransaction) {
      setFormData({
        description: "",
        amount: "",
        type: "expense",
        category: expenseCategories[0],
        date: getToday(),
      });
    }
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="type">Type</label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleTypeChange}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <input
          id="description"
          name="description"
          type="text"
          placeholder="e.g. Lunch at warteg"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount (Rp)</label>
        <input
          id="amount"
          name="amount"
          type="number"
          min="1"
          placeholder="50000"
          value={formData.amount}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTransaction ? "Save Changes" : "Add Transaction"}
        </button>
        {editingTransaction && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TransactionForm;
