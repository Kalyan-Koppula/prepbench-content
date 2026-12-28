import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // TODO: add (button + Enter), toggle, delete, filter, count, persist to localStorage

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 360, margin: "24px auto" }}>
      <h1>Todos</h1>
      <div style={{ display: "flex", gap: 8 }}>
        <input aria-label="New todo" value={text} onChange={(e) => setText(e.target.value)} />
        <button>Add</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </main>
  );
}
