import { useRef, useState } from "react";

const TABS = [
  { id: "overview", label: "Overview", content: "A lightweight daypack for city commutes." },
  { id: "specs", label: "Specs", content: "20 litres, 640 grams, recycled nylon." },
  { id: "reviews", label: "Reviews", content: "4.6 out of 5 from 212 reviews." },
];

export default function App() {
  const [selected, setSelected] = useState(TABS[0].id);
  const tabRefs = useRef([]);

  function select(index) {
    setSelected(TABS[index].id);
    tabRefs.current[index].focus();
  }

  function onKeyDown(e, index) {
    const last = TABS.length - 1;
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <div role="tablist" aria-label="Product details" style={{ display: "flex", gap: 4, borderBottom: "1px solid #ccc" }}>
        {TABS.map((tab, i) => {
          const isSelected = tab.id === selected;
          return (
            <button
              key={tab.id}
              ref={(el) => (tabRefs.current[i] = el)}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              style={{ padding: "8px 12px", border: 0, background: "none", borderBottom: isSelected ? "2px solid #333" : "2px solid transparent", fontWeight: isSelected ? 600 : 400 }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {TABS.map((tab) => (
        <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} tabIndex={0} hidden={tab.id !== selected} style={{ padding: 16 }}>
          {tab.content}
        </div>
      ))}
    </main>
  );
}
