import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);

  // TODO: role="dialog" + aria-modal + aria-labelledby, focus Cancel on open,
  // trap Tab / Shift+Tab, Escape + backdrop + Cancel close, return focus, Delete

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <button onClick={() => setOpen(true)}>Delete account</button>
      {open && (
        <div>
          <h2>Delete your account?</h2>
          <p>This can't be undone.</p>
          <button>Cancel</button>
          <button>Delete</button>
        </div>
      )}
    </main>
  );
}
