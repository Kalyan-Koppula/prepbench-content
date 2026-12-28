**Key insight:** decide everything at the moment the second card is picked. A match is settled immediately; only a *mismatch* needs a timer, and "a mismatched pair is showing" (`open.length === 2`) is exactly the condition under which clicks are ignored. No separate "locked" flag is needed.

## Approach

1. **State.** `cards: { value, matched }[]`, `open: number[]` (indexes face up but not matched, at most two), `moves`. Whether a card is face up is `matched || open.includes(i)`; whether the game is won is `cards.every(c => c.matched)`.
2. **Flip(i).** Ignore it if two are already open, if `i` is already open, or if the card is matched. With none open, open it. With one open, count a move and compare values: a match marks both matched and clears `open`; a mismatch sets `open = [first, i]`.
3. **Flip back.** A 600 ms timeout clears `open`. In React, an effect keyed on `open` starts it and its cleanup cancels it (so a restart mid-pause can't flip cards on the new deck).
4. **Deck.** Fisher–Yates shuffle. Reading `window.MEMORY_CARDS` first is a seam for tests, the same idea as injecting a random seed.

## Accessibility

Cards are `<button>`s labelled by position ("Card 5"), with the value as text when face up, so a screen reader hears "Card 5, banana". Matched cards are `disabled`. A live region for the result (and ideally for "No match") keeps non-visual players informed.

## Pitfalls

- `cards.sort(() => Math.random() - 0.5)`: a biased shuffle that also depends on the engine's sort algorithm.
- Allowing a third click during the pause, which opens three cards and breaks the comparison.
- Counting a move on every card flip instead of every pair.
- Forgetting to cancel the flip-back timer on restart.
- Storing `faceUp` on each card *and* an `open` list, and letting them disagree.

## Follow-ups

- A timer and a best score in `localStorage`.
- Difficulty levels (4×4, 6×6) and a CSS 3D flip animation (`transform: rotateY(180deg)` with `backface-visibility: hidden`).
- Keyboard grid navigation with arrow keys.
- A two-player mode where a match earns another turn.
