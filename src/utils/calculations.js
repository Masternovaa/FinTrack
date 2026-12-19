// Adds up all income and all expenses, then works out the balance.
export function calculateTotals(transactions) {
  let income = 0;
  let expenses = 0;

  // Loop through every transaction and add its amount to the right total
  for (const t of transactions) {
    if (t.type === "income") {
      income += t.amount;
    } else {
      expenses += t.amount;
    }
  }

  return { income, expenses, balance: income - expenses };
}

// Groups transactions by month and totals each month.
// Returns an array like:
// [{ month: "2026-12", income: 15500000, expenses: 3840000, net: 11660000 }, ...]
export function getMonthlySummary(transactions) {
  // An object used as a dictionary: key = "2026-12", value = that month's totals
  const months = {};

  for (const t of transactions) {
    // A date looks like "2026-12-05", so the first 7 characters are the month
    const monthKey = t.date.slice(0, 7);

    // First time we see this month, create an empty entry for it
    if (!months[monthKey]) {
      months[monthKey] = { month: monthKey, income: 0, expenses: 0 };
    }

    if (t.type === "income") {
      months[monthKey].income += t.amount;
    } else {
      months[monthKey].expenses += t.amount;
    }
  }

  // Object.values() turns the dictionary into an array.
  // We add "net" (income - expenses) and sort with the newest month first.
  return Object.values(months)
    .map((m) => ({ ...m, net: m.income - m.expenses }))
    .sort((a, b) => b.month.localeCompare(a.month));
}
