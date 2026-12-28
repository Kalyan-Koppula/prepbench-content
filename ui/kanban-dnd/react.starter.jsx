import { useState } from "react";

const INITIAL = {
  columns: [
    { id: "todo", title: "To do", cardIds: ["c1", "c2"] },
    { id: "doing", title: "In progress", cardIds: ["c3"] },
    { id: "done", title: "Done", cardIds: ["c4"] },
  ],
  cards: {
    c1: { id: "c1", title: "Write spec" },
    c2: { id: "c2", title: "Design API" },
    c3: { id: "c3", title: "Build login" },
    c4: { id: "c4", title: "Set up repo" },
  },
};

export default function App() {
  const [board, setBoard] = useState(INITIAL);

  // TODO: drag and drop between and within columns, Move buttons, New card

  return (
    <main style={{ fontFamily: "sans-serif", display: "flex", gap: 16, padding: 24 }}>
      {board.columns.map((col) => (
        <section key={col.id} style={{ flex: 1, background: "#f4f5f7", padding: 8, borderRadius: 8 }}>
          <h2>{col.title}</h2>
          <ul>
            {col.cardIds.map((id) => (
              <li key={id}>{board.cards[id].title}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
