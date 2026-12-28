import { useState } from "react";

const LENGTH = 6;

export default function App() {
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));

  // TODO: digits only, auto-advance, Backspace, arrows, paste, completion message

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {digits.map((d, i) => (
          <input key={i} value={d} onChange={() => {}} style={{ width: 40, height: 48, textAlign: "center", fontSize: 24 }} />
        ))}
      </div>
    </main>
  );
}
