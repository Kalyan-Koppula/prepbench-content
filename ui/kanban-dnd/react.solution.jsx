import { useRef, useState } from "react";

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

// Move a card into column `toCol`, before card `beforeId` (or at the end).
function moveCard(board, cardId, toCol, beforeId = null) {
  if (cardId === beforeId) return board;
  const columns = board.columns.map((c) => ({ ...c, cardIds: c.cardIds.filter((id) => id !== cardId) }));
  const target = columns.find((c) => c.id === toCol);
  const at = beforeId ? target.cardIds.indexOf(beforeId) : -1;
  target.cardIds.splice(at === -1 ? target.cardIds.length : at, 0, cardId);
  return { ...board, columns };
}

const small = { padding: "0 6px", fontSize: 12 };

export default function App() {
  const [board, setBoard] = useState(INITIAL);
  const [over, setOver] = useState(null); // column id under the pointer while dragging
  const [title, setTitle] = useState("");
  const dragged = useRef(null);
  const nextId = useRef(5);

  const locate = (cardId) => {
    const ci = board.columns.findIndex((c) => c.cardIds.includes(cardId));
    return { ci, index: board.columns[ci].cardIds.indexOf(cardId) };
  };

  function shift(cardId, dCol, dRow) {
    const { ci, index } = locate(cardId);
    if (dCol) return setBoard((b) => moveCard(b, cardId, b.columns[ci + dCol].id));
    const ids = board.columns[ci].cardIds;
    // Up: before the previous card. Down: before the card after next (or the end).
    const before = dRow < 0 ? ids[index - 1] : (ids[index + 2] ?? null);
    setBoard((b) => moveCard(b, cardId, b.columns[ci].id, before));
  }

  function onDrop(e, colId) {
    e.preventDefault();
    const cardId = e.dataTransfer?.getData("text/plain") || dragged.current;
    const beforeEl = e.target.closest("[data-card-id]");
    if (cardId) setBoard((b) => moveCard(b, cardId, colId, beforeEl?.dataset.cardId ?? null));
    setOver(null);
  }

  function addCard() {
    if (!title.trim()) return;
    const id = `c${nextId.current++}`;
    setBoard((b) => ({
      cards: { ...b.cards, [id]: { id, title: title.trim() } },
      columns: b.columns.map((c, i) => (i === 0 ? { ...c, cardIds: [...c.cardIds, id] } : c)),
    }));
    setTitle("");
  }

  return (
    <main style={{ fontFamily: "sans-serif", padding: 24 }}>
      <div style={{ marginBottom: 12 }}>
        <label>
          New card <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>{" "}
        <button onClick={addCard}>Add card</button>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {board.columns.map((col, ci) => (
          <section
            key={col.id}
            aria-labelledby={`col-${col.id}`}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(col.id);
            }}
            onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(null)}
            onDrop={(e) => onDrop(e, col.id)}
            style={{ flex: 1, background: over === col.id ? "#dfe9ff" : "#f4f5f7", padding: 8, borderRadius: 8, minHeight: 200 }}
          >
            <h2 id={`col-${col.id}`} style={{ fontSize: 16 }}>
              {col.title}
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, minHeight: 40 }}>
              {col.cardIds.map((id, i) => (
                <li
                  key={id}
                  data-card-id={id}
                  draggable="true"
                  onDragStart={(e) => {
                    dragged.current = id;
                    e.dataTransfer?.setData("text/plain", id);
                  }}
                  onDragEnd={() => {
                    dragged.current = null;
                    setOver(null);
                  }}
                  style={{ background: "white", padding: 8, marginBottom: 8, borderRadius: 6, boxShadow: "0 1px 2px rgba(0,0,0,0.15)", cursor: "grab" }}
                >
                  <span>{board.cards[id].title}</span>
                  <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                    <button aria-label="Move left" disabled={ci === 0} onClick={() => shift(id, -1, 0)} style={small}>←</button>
                    <button aria-label="Move up" disabled={i === 0} onClick={() => shift(id, 0, -1)} style={small}>↑</button>
                    <button aria-label="Move down" disabled={i === col.cardIds.length - 1} onClick={() => shift(id, 0, 1)} style={small}>↓</button>
                    <button aria-label="Move right" disabled={ci === board.columns.length - 1} onClick={() => shift(id, 1, 0)} style={small}>→</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
