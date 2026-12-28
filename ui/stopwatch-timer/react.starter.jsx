import { useState } from "react";

export default function App() {
  const [elapsed, setElapsed] = useState(0); // milliseconds

  // TODO: Start/Stop, Lap, Reset; format as MM:SS.cc; clean up the interval

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <div role="timer" style={{ fontSize: 40, fontVariantNumeric: "tabular-nums" }}>
        00:00.00
      </div>
      <button>Start</button>
    </main>
  );
}
