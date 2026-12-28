import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "todos";
const FILTERS = { All: () => true, Active: (t) => !t.done, Completed: (t) => t.done };

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(load);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");
  const nextId = useRef(Math.max(0, ...todos.map((t) => t.id)) + 1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function add() {
    const trimmed = text.trim();
    if (!trimmed) return;
    const id = nextId.current++;
    setTodos((list) => [...list, { id, text: trimmed, done: false }]);
    setText("");
  }

  const toggle = (id) => setTodos((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTodos((list) => list.filter((t) => t.id !== id));

  const visible = todos.filter(FILTERS[filter]);
  const left = todos.filter((t) => !t.done).length;

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 360, margin: "24px auto" }}>
      <h1>Todos</h1>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          aria-label="New todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button onClick={add}>Add</button>
      </div>
      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        {Object.keys(FILTERS).map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {visible.map((todo) => (
          <li key={todo.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ flex: 1, textDecoration: todo.done ? "line-through" : "none" }}>
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} /> {todo.text}
            </label>
            <button aria-label={`Delete ${todo.text}`} onClick={() => remove(todo.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite">
        {left} {left === 1 ? "item" : "items"} left
      </p>
    </main>
  );
}
