import { useState } from "react";

// Provided: resolves to matching country names after a short delay. Tests replace it.
const COUNTRIES = ["Argentina", "Australia", "Austria", "Brazil", "Canada", "Chile", "China", "Denmark", "Egypt", "France", "Germany", "India", "Indonesia", "Ireland", "Italy", "Japan", "Kenya", "Mexico", "Nepal", "Norway", "Spain", "Sweden"];
window.searchCountries ??= (query) =>
  new Promise((resolve) => setTimeout(() => resolve(COUNTRIES.filter((c) => c.toLowerCase().includes(query.toLowerCase()))), 300 + Math.random() * 400));

export default function App() {
  const [text, setText] = useState("");

  // TODO: debounce 300ms, call window.searchCountries, ignore stale responses,
  // combobox + listbox ARIA, loading / no results / error, keyboard, choose an option

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 360, margin: "24px auto" }}>
      <label>
        Country <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
    </main>
  );
}
