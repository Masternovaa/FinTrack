import { useState, useEffect } from "react";

// Shows a message, then slides away by itself.
function Toast({ message, onClose }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // After 2.6s start the exit animation, 240ms later tell the parent to remove us
    const startLeave = setTimeout(() => setLeaving(true), 2600);
    const remove = setTimeout(onClose, 2840);

    // Cleanup: cancel the timers if the toast disappears early
    return () => {
      clearTimeout(startLeave);
      clearTimeout(remove);
    };
  }, [onClose]);

  return (
    <div
      className={`toast ${leaving ? "leaving" : ""}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}

export default Toast;
