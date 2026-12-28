import { useRef, useState } from "react";

const LENGTH = 6;

export default function App() {
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const boxes = useRef([]);

  const focus = (i) => boxes.current[Math.max(0, Math.min(LENGTH - 1, i))]?.focus();

  // Spread characters across the boxes from index i; used by typing, autofill and paste.
  function fillFrom(i, chars) {
    const next = [...digits];
    let j = i;
    for (const c of chars) {
      if (j >= LENGTH) break;
      next[j++] = c;
    }
    setDigits(next);
    focus(j);
  }

  function setAt(i, value) {
    setDigits((d) => d.map((x, k) => (k === i ? value : x)));
  }

  function onChange(i, e) {
    let v = e.target.value.replace(/\D/g, "");
    if (!v) return setAt(i, "");
    // Typed into a box that already had a digit: keep the new one.
    if (digits[i] && v.length === 2 && v.startsWith(digits[i])) v = v.slice(1);
    fillFrom(i, v);
  }

  function onKeyDown(i, e) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[i]) setAt(i, "");
      else if (i > 0) {
        setAt(i - 1, "");
        focus(i - 1);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focus(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focus(i + 1);
    }
  }

  function onPaste(i, e) {
    e.preventDefault();
    const v = e.clipboardData.getData("text").replace(/\D/g, "");
    if (v) fillFrom(i, v);
  }

  const complete = digits.every(Boolean);

  return (
    <main style={{ fontFamily: "sans-serif", margin: 24 }}>
      <fieldset style={{ border: 0, padding: 0 }}>
        <legend>Enter the code we sent you</legend>
        <div style={{ display: "flex", gap: 8 }}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (boxes.current[i] = el)}
              aria-label={`Digit ${i + 1} of ${LENGTH}`}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              value={d}
              onChange={(e) => onChange(i, e)}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={(e) => onPaste(i, e)}
              onFocus={(e) => e.target.select()}
              style={{ width: 40, height: 48, textAlign: "center", fontSize: 24 }}
            />
          ))}
        </div>
      </fieldset>
      <p role="status">{complete && `Code entered: ${digits.join("")}`}</p>
    </main>
  );
}
