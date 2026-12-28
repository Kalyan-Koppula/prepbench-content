import { useEffect, useRef, useState } from "react";

const clamp = (n) => Math.min(100, Math.max(0, n));

export default function App() {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef(null);

  function stop() {
    clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
  }

  function start() {
    stop();
    setValue(0);
    setRunning(true);
    timer.current = setInterval(() => setValue((v) => clamp(v + 10)), 100);
  }

  // Stop at 100, and never leave the interval behind on unmount.
  useEffect(() => {
    if (value >= 100 && timer.current) stop();
  }, [value]);
  useEffect(() => () => clearInterval(timer.current), []);

  function onInput(e) {
    const n = Number.parseFloat(e.target.value);
    if (!Number.isNaN(n)) setValue(clamp(Math.round(n)));
  }

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <p id="upload-label" style={{ marginBottom: 4 }}>
        Upload progress
      </p>
      <div
        role="progressbar"
        aria-labelledby="upload-label"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        style={{ height: 12, background: "#eee", borderRadius: 6, overflow: "hidden" }}
      >
        <div style={{ width: `${value}%`, height: "100%", background: value === 100 ? "#2e9e5b" : "#4a90e2", transition: "width 0.1s linear" }} />
      </div>
      <p aria-live="polite">{value === 100 ? "Upload complete" : `${value}%`}</p>
      <label>
        Set progress <input type="number" min={0} max={100} onChange={onInput} style={{ width: 64 }} />
      </label>
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button onClick={start} disabled={running}>
          Start upload
        </button>
        <button
          onClick={() => {
            stop();
            setValue(0);
          }}
        >
          Cancel
        </button>
      </div>
    </main>
  );
}
