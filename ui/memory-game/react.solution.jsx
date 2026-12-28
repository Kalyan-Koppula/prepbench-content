import { useEffect, useState } from "react";

const SYMBOLS = ["🍎", "🍌", "🍇", "🍒", "🥝", "🍑"];

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const newDeck = () => (window.MEMORY_CARDS ? [...window.MEMORY_CARDS] : shuffle([...SYMBOLS, ...SYMBOLS]));
const deal = () => newDeck().map((value) => ({ value, matched: false }));

export default function App() {
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState([]); // indexes face up and not yet matched (0–2)
  const [moves, setMoves] = useState(0);

  // A mismatched pair stays visible briefly, then turns back.
  useEffect(() => {
    if (open.length !== 2) return;
    const t = setTimeout(() => setOpen([]), 600);
    return () => clearTimeout(t);
  }, [open]);

  function flip(i) {
    if (open.length === 2 || open.includes(i) || cards[i].matched) return;
    if (open.length === 0) return setOpen([i]);
    const first = open[0];
    setMoves((m) => m + 1);
    if (cards[first].value === cards[i].value) {
      setCards((cs) => cs.map((c, k) => (k === first || k === i ? { ...c, matched: true } : c)));
      setOpen([]);
    } else {
      setOpen([first, i]);
    }
  }

  function restart() {
    setCards(deal());
    setOpen([]);
    setMoves(0);
  }

  const won = cards.every((c) => c.matched);

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <p>Moves: {moves}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 64px)", gap: 8 }}>
        {cards.map((card, i) => {
          const up = card.matched || open.includes(i);
          return (
            <button
              key={i}
              aria-label={`Card ${i + 1}`}
              onClick={() => flip(i)}
              disabled={card.matched}
              style={{ height: 64, fontSize: 28, background: up ? "#fff" : "#4a90e2", border: "1px solid #ccc", borderRadius: 8 }}
            >
              {up ? card.value : ""}
            </button>
          );
        })}
      </div>
      {won && (
        <>
          <p role="status">You won in {moves} moves!</p>
          <button onClick={restart}>Play again</button>
        </>
      )}
    </main>
  );
}
