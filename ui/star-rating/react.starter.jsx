import { useState } from "react";

const WORDS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

export default function App() {
  const [rating, setRating] = useState(0);

  // TODO: radio per star, hover preview, status text, Clear rating

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <fieldset>
        <legend>Rate this product</legend>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n}>☆</span>
        ))}
      </fieldset>
    </main>
  );
}
