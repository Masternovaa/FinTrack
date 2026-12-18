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
