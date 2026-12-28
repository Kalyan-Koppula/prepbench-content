import { useState } from "react";

const TABS = [
  { id: "overview", label: "Overview", content: "A lightweight daypack for city commutes." },
  { id: "specs", label: "Specs", content: "20 litres, 640 grams, recycled nylon." },
  { id: "reviews", label: "Reviews", content: "4.6 out of 5 from 212 reviews." },
];

export default function App() {
  const [selected, setSelected] = useState(TABS[0].id);

  // TODO: roles, aria-selected, tabIndex, panels, arrow / Home / End keys

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <div>
        {TABS.map((tab) => (
          <button key={tab.id}>{tab.label}</button>
        ))}
      </div>
    </main>
  );
}
