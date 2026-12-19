// A reusable card. The same component is used three times
// (balance, income, expenses) with different props.
// "variant" controls the color: "balance", "income", or "expense".
function SummaryCard({ title, amount, variant }) {
  return (
    <div className={`summary-card ${variant}`}>
      <p className="summary-title">{title}</p>
      <p className={`summary-amount ${variant}`}>{amount}</p>
    </div>
  );
}

export default SummaryCard;
