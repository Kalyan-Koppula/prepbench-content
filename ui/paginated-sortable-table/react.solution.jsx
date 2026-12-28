import { useState } from "react";

const EMPLOYEES = [
  { id: 1, name: "Asha Rao", department: "Engineering", salary: 125000 },
  { id: 2, name: "Ben Ortiz", department: "Design", salary: 98000 },
  { id: 3, name: "Chen Wei", department: "Engineering", salary: 142000 },
  { id: 4, name: "Divya Nair", department: "Marketing", salary: 87000 },
  { id: 5, name: "Elif Kaya", department: "Sales", salary: 76000 },
  { id: 6, name: "Farah Haddad", department: "Engineering", salary: 118000 },
  { id: 7, name: "Goran Petrov", department: "Design", salary: 105000 },
  { id: 8, name: "Hana Sato", department: "Sales", salary: 69000 },
  { id: 9, name: "Ivan Silva", department: "Marketing", salary: 93000 },
  { id: 10, name: "Jade Kim", department: "Engineering", salary: 131000 },
  { id: 11, name: "Kofi Mensah", department: "Sales", salary: 81000 },
  { id: 12, name: "Lena Fischer", department: "Design", salary: 112000 },
];
const PAGE_SIZE = 5;
const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "department", label: "Department" },
  { key: "salary", label: "Salary" },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function compare(a, b) {
  return typeof a === "number" ? a - b : a.localeCompare(b);
}

export default function App() {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState(null); // { key, direction: "ascending" | "descending" }
  const [page, setPage] = useState(1);

  // Derived on every render: filter → sort → page.
  const q = filter.trim().toLowerCase();
  const matching = EMPLOYEES.filter((e) => e.name.toLowerCase().includes(q) || e.department.toLowerCase().includes(q));
  const sorted = sort ? [...matching].sort((a, b) => compare(a[sort.key], b[sort.key]) * (sort.direction === "ascending" ? 1 : -1)) : matching;
  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = sorted.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  function toggleSort(key) {
    setSort((s) => (!s || s.key !== key ? { key, direction: "ascending" } : s.direction === "ascending" ? { key, direction: "descending" } : null));
    setPage(1);
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "24px auto" }}>
      <label>
        Filter{" "}
        <input
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        />
      </label>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
        <thead>
          <tr>
            {COLUMNS.map((c) => {
              const dir = sort?.key === c.key ? sort.direction : undefined;
              return (
                <th key={c.key} aria-sort={dir} style={{ textAlign: "left", borderBottom: "2px solid #333" }}>
                  <button onClick={() => toggleSort(c.key)} style={{ border: 0, background: "none", font: "inherit", fontWeight: 600, padding: "6px 0", cursor: "pointer" }}>
                    {c.label} <span aria-hidden="true">{dir === "ascending" ? "▲" : dir === "descending" ? "▼" : "↕"}</span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: 6 }}>{e.name}</td>
              <td>{e.department}</td>
              <td>{money.format(e.salary)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No matching employees</p>}
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
        <button onClick={() => setPage(current - 1)} disabled={current === 1}>
          Previous
        </button>
        <span>
          Page {current} of {pages}
        </span>
        <button onClick={() => setPage(current + 1)} disabled={current === pages}>
          Next
        </button>
      </div>
    </main>
  );
}
