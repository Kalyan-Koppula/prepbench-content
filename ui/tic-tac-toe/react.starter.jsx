import { useState } from "react";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));

  // TODO: alternate turns, ignore taken cells, detect winner / draw, Restart

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 64px)", gap: 4 }}>
        {board.map((cell, i) => (
          <button key={i} style={{ height: 64, fontSize: 28 }}>
            {cell}
          </button>
        ))}
      </div>
    </main>
  );
}
