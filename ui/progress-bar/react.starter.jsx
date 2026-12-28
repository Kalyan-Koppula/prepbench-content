import { useState } from "react";

export default function App() {
  const [value, setValue] = useState(0);

  // TODO: progressbar ARIA, text, Set progress input (clamped), Start upload, Cancel

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 420, margin: "24px auto" }}>
      <div style={{ height: 12, background: "#eee", borderRadius: 6 }}>
        <div style={{ width: "0%", height: "100%", background: "#4a90e2", borderRadius: 6 }} />
      </div>
      <button>Start upload</button>
    </main>
  );
}
