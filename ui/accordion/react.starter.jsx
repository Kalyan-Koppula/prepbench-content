import { useState } from "react";

const SECTIONS = [
  { id: "shipping", title: "Shipping", body: "Orders ship within 2 business days." },
  { id: "returns", title: "Returns", body: "Return unused items within 30 days for a full refund." },
  { id: "warranty", title: "Warranty", body: "Every bag is covered for two years against defects." },
  { id: "payment", title: "Payment", body: "We accept cards, UPI and net banking." },
];

export default function App() {
  const [open, setOpen] = useState([]);

  // TODO: toggle sections, single vs multiple mode, aria-expanded, regions

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <h1>FAQ</h1>
      {SECTIONS.map((s) => (
        <div key={s.id}>
          <h3>
            <button>{s.title}</button>
          </h3>
          <div>{s.body}</div>
        </div>
      ))}
    </main>
  );
}
