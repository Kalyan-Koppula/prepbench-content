import { useState } from "react";

const SECTIONS = [
  { id: "shipping", title: "Shipping", body: "Orders ship within 2 business days." },
  { id: "returns", title: "Returns", body: "Return unused items within 30 days for a full refund." },
  { id: "warranty", title: "Warranty", body: "Every bag is covered for two years against defects." },
  { id: "payment", title: "Payment", body: "We accept cards, UPI and net banking." },
];

export default function App() {
  // Open ids, oldest first, so switching to single mode can keep the latest.
  const [open, setOpen] = useState([]);
  const [multiple, setMultiple] = useState(false);

  function toggle(id) {
    setOpen((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return multiple ? [...prev, id] : [id];
    });
  }

  function changeMode(next) {
    setMultiple(next);
    if (!next) setOpen((prev) => prev.slice(-1));
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <h1>FAQ</h1>
      <label>
        <input type="checkbox" checked={multiple} onChange={(e) => changeMode(e.target.checked)} /> Allow multiple open
      </label>
      {SECTIONS.map((s) => {
        const isOpen = open.includes(s.id);
        return (
          <div key={s.id} style={{ borderBottom: "1px solid #ddd" }}>
            <h3 style={{ margin: 0 }}>
              <button
                id={`h-${s.id}`}
                aria-expanded={isOpen}
                aria-controls={`p-${s.id}`}
                onClick={() => toggle(s.id)}
                style={{ width: "100%", textAlign: "left", padding: "12px 0", border: 0, background: "none", font: "inherit", fontWeight: 600 }}
              >
                {isOpen ? "▾" : "▸"} {s.title}
              </button>
            </h3>
            <div id={`p-${s.id}`} role="region" aria-labelledby={`h-${s.id}`} hidden={!isOpen} style={{ paddingBottom: 12 }}>
              {s.body}
            </div>
          </div>
        );
      })}
    </main>
  );
}
