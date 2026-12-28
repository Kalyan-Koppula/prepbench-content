import { useState } from "react";

const WORDS = ["Poor", "Fair", "Good", "Very good", "Excellent"];
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };

export default function App() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(null);
  const shown = hovered ?? rating;

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <fieldset onMouseLeave={() => setHovered(null)} style={{ border: 0, padding: 0 }}>
        <legend>Rate this product</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} onMouseEnter={() => setHovered(n)} style={{ cursor: "pointer", fontSize: 32, color: n <= shown ? "#f5a623" : "#bbb" }}>
            <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} style={hidden} />
            <span aria-hidden="true">{n <= shown ? "★" : "☆"}</span>
            <span style={hidden}>
              {n} {n === 1 ? "star" : "stars"}
            </span>
          </label>
        ))}
      </fieldset>
      <p aria-live="polite">{shown ? `${WORDS[shown - 1]} (${shown} of 5)` : "No rating yet"}</p>
      <button onClick={() => setRating(0)}>Clear rating</button>
    </main>
  );
}
