import { useEffect, useRef, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");
function format(ms) {
  const cs = Math.floor(ms / 10);
  return `${pad(Math.floor(cs / 6000))}:${pad(Math.floor(cs / 100) % 60)}.${pad(cs % 100)}`;
}

export default function App() {
  const [running, setRunning] = useState(false);
  const [now, setNow] = useState(0);
  const [laps, setLaps] = useState([]);
  // Time banked by earlier runs, and when the current run started.
  const before = useRef(0);
  const startedAt = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 25);
    return () => clearInterval(id);
  }, [running]);

  const elapsed = before.current + (running ? now - startedAt.current : 0);

  function toggle() {
    const t = Date.now();
    if (running) {
      before.current += t - startedAt.current;
    } else {
      startedAt.current = t;
    }
    setNow(t);
    setRunning(!running);
  }

  function reset() {
    before.current = 0;
    setNow(0);
    setLaps([]);
  }

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <div role="timer" style={{ fontSize: 40, fontVariantNumeric: "tabular-nums" }}>
        {format(elapsed)}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={toggle}>{running ? "Stop" : "Start"}</button>
        <button onClick={() => setLaps((l) => [...l, elapsed])} disabled={!running}>
          Lap
        </button>
        <button onClick={reset} disabled={running}>
          Reset
        </button>
      </div>
      <ol>
        {laps.map((ms, i) => (
          <li key={i}>
            Lap {i + 1} <span style={{ fontVariantNumeric: "tabular-nums" }}>{format(ms)}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
