import { useState } from "react";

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

export default function App() {
  const [cards, setCards] = useState(() => newDeck().map((value) => ({ value, matched: false })));

  // TODO: flip two at a time, match or flip back after 600ms, Moves, win + Play again

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 64px)", gap: 8 }}>
        {cards.map((card, i) => (
          <button key={i} style={{ height: 64, fontSize: 28 }} />
        ))}
      </div>
    </main>
  );
}
