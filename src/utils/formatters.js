// Formats a number as Indonesian Rupiah, e.g. 1500000 -> "Rp 1.500.000".
// Intl.NumberFormat is built into JavaScript, so no library is needed.
export function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0, // Rupiah is normally shown without decimals
  }).format(amount);
}

// Formats a date string like "2026-12-05" -> "5 Des 2026"
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Formats a month key like "2026-12" -> "Desember 2026"
export function formatMonth(monthKey) {
  const [year, month] = monthKey.split("-");
  // Months in JavaScript start at 0, so we subtract 1
  return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString(
    "id-ID",
    {
      month: "long",
      year: "numeric",
    },
  );
}

// Short money format for chart axes: 12000000 -> "12 jt"
export function formatCompact(amount) {
  return new Intl.NumberFormat("id-ID", { notation: "compact" }).format(amount);
}

// Short month label: "2026-12" -> "Des 2026"
export function formatMonthShort(monthKey) {
  const [year, month] = monthKey.split("-");
  return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString(
    "id-ID",
    {
      month: "short",
      year: "numeric",
    },
  );
}
