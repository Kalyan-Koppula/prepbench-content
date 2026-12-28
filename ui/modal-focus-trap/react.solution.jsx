import { useEffect, useRef, useState } from "react";

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Modal({ title, onClose, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    dialog.current.querySelector(FOCUSABLE)?.focus();
    // Runs when the modal unmounts: give focus back to whatever opened it.
    return () => opener?.focus?.();
  }, []);

  function onKeyDown(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const items = [...dialog.current.querySelectorAll(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "grid", placeItems: "center" }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="dialog-title" ref={dialog} onKeyDown={onKeyDown} style={{ background: "white", padding: 24, borderRadius: 8, minWidth: 280 }}>
        <h2 id="dialog-title" style={{ marginTop: 0 }}>
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <button onClick={() => setOpen(true)}>Delete account</button>
      {deleted && <p role="status">Account deleted</p>}
      {open && (
        <Modal title="Delete your account?" onClose={() => setOpen(false)}>
          <p>This can't be undone.</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button onClick={() => setOpen(false)}>Cancel</button>
            <button
              onClick={() => {
                setDeleted(true);
                setOpen(false);
              }}
              style={{ background: "#c0392b", color: "white" }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
