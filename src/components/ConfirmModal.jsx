import { useEffect } from "react";
import { formatCurrency } from "../utils/formatters";

// A reusable confirmation dialog. It does not decide anything itself:
// the parent passes the transaction and two functions (props).
function ConfirmModal({ transaction, onCancel, onConfirm }) {
  // Let the Escape key close the modal.
  // The function we return from useEffect is a CLEANUP: React runs it when
  // the modal disappears, so the listener doesn't stay active forever.
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onCancel]);

  return (
    // Clicking the dark backdrop cancels
    <div className="modal-backdrop" onClick={onCancel}>
      {/* stopPropagation: clicks INSIDE the modal must not reach the backdrop */}
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-icon">
          {/* Trash icon as inline SVG, so no icon library is needed */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </div>

        <h2 id="modal-title">Delete Transaction?</h2>
        <p className="modal-text">This action cannot be undone.</p>

        <div className="modal-details">
          <strong>{transaction.description}</strong>
          <span>{formatCurrency(transaction.amount)}</span>
        </div>

        <div className="modal-actions">
          {/* autoFocus puts the keyboard focus on the safe option */}
          <button className="btn btn-secondary" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button className="btn btn-destructive" onClick={onConfirm}>
            Delete Transaction
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
