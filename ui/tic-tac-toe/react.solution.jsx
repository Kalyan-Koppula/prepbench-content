import { useState } from "react";

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
];

function winnerOf(board) {
  for (const [a, b, c] of LINES) if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  return null;
}

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));

  // Everything else is derived from the board.
  const moves = board.filter(Boolean).length;
  const next = moves % 2 === 0 ? "X" : "O";
  const winner = winnerOf(board);
  const over = Boolean(winner) || moves === 9;
  const status = winner ? `Winner: ${winner}` : moves === 9 ? "Draw" : `Next player: ${next}`;

  function play(i) {
    if (over || board[i]) return;
    setBoard((b) => b.map((cell, j) => (j === i ? next : cell)));
  }

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <p aria-live="polite" style={{ fontWeight: 600 }}>
        {status}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 64px)", gap: 4 }}>
        {board.map((cell, i) => (
          <button key={i} aria-label={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`} onClick={() => play(i)} style={{ height: 64, fontSize: 28 }}>
            {cell}
          </button>
        ))}
      </div>
      <button onClick={() => setBoard(Array(9).fill(null))} style={{ marginTop: 12 }}>
        Restart
      </button>
    </main>
  );
}
