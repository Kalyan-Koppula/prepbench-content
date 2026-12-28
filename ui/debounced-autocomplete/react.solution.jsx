import { useEffect, useRef, useState } from "react";

// Provided: resolves to matching country names after a short delay. Tests replace it.
const COUNTRIES = ["Argentina", "Australia", "Austria", "Brazil", "Canada", "Chile", "China", "Denmark", "Egypt", "France", "Germany", "India", "Indonesia", "Ireland", "Italy", "Japan", "Kenya", "Mexico", "Nepal", "Norway", "Spain", "Sweden"];
window.searchCountries ??= (query) =>
  new Promise((resolve) => setTimeout(() => resolve(COUNTRIES.filter((c) => c.toLowerCase().includes(query.toLowerCase()))), 300 + Math.random() * 400));

const DELAY = 300;

export default function App() {
  const [text, setText] = useState(""); // what the input shows
  const [term, setTerm] = useState(""); // what we search for
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const latest = useRef(0);

  useEffect(() => {
    const q = term.trim();
    const id = ++latest.current; // any older request is now stale
    if (!q) {
      setStatus("idle");
      setResults([]);
      setOpen(false);
      return;
    }
    const timer = setTimeout(async () => {
      setStatus("loading");
      setOpen(true);
      try {
        const found = await window.searchCountries(q);
        if (id !== latest.current) return;
        setResults(found);
        setActive(-1);
        setStatus("done");
      } catch {
        if (id !== latest.current) return;
        setResults([]);
        setStatus("error");
      }
    }, DELAY);
    return () => clearTimeout(timer);
  }, [term]);

  function choose(name) {
    latest.current++; // drop anything still in flight
    setText(name);
    setOpen(false);
    setResults([]);
    setStatus("idle");
  }

  function onKeyDown(e) {
    if (e.key === "Escape") return setOpen(false);
    if (!open || !results.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i === -1 && step === -1 ? results.length - 1 : (i + step + results.length) % results.length));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      choose(results[active]);
    }
  }

  const showList = open && status === "done" && results.length > 0;

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 360, margin: "24px auto" }}>
      <label htmlFor="country">Country</label>
      <input
        id="country"
        role="combobox"
        aria-autocomplete="list"
        aria-controls="country-list"
        aria-expanded={showList}
        aria-activedescendant={showList && active >= 0 ? `country-${active}` : undefined}
        autoComplete="off"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setTerm(e.target.value);
        }}
        onKeyDown={onKeyDown}
        style={{ display: "block", width: "100%", padding: 6 }}
      />
      {showList && (
        <ul id="country-list" role="listbox" style={{ listStyle: "none", margin: 0, padding: 0, border: "1px solid #ccc" }}>
          {results.map((name, i) => (
            <li
              key={name}
              id={`country-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()} // keep focus in the input
              onClick={() => choose(name)}
              style={{ padding: 6, background: i === active ? "#e6f0ff" : "transparent", cursor: "pointer" }}
            >
              {name}
            </li>
          ))}
        </ul>
      )}
      <p role="status">
        {open && status === "loading" && "Loading…"}
        {open && status === "done" && results.length === 0 && "No results"}
        {open && status === "error" && "Something went wrong"}
      </p>
    </main>
  );
}
