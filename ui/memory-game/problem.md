---
title: Memory Game
difficulty: Medium
order: 13
category: Game state
tags: [game-logic, timers, shuffle, derived-state]
frequency: medium
hints:
  - 'State is the deck (value + matched for each card), the indexes currently face up (at most two) and the move count. "Won" is derived.'
  - 'Decide a match the moment the second card is picked. Only a mismatch needs a timer, and while it''s pending, ignore clicks.'
  - 'Shuffle with Fisher–Yates; `sort(() => Math.random() - 0.5)` is biased.'
---

Build a memory (concentration) game: twelve face-down cards, six pairs. Flip two at a time; matching pairs stay face up.

The deck order comes from `window.MEMORY_CARDS` when it's set (the tests use this to fix the order); otherwise shuffle the six pairs yourself:

```js
const deck = window.MEMORY_CARDS ? [...window.MEMORY_CARDS] : shuffle([...SYMBOLS, ...SYMBOLS])
```

## Requirements

- Twelve cards, face down. A face-down card doesn't show its value; a face-up or matched card shows it as text.
- Clicking a face-down card turns it face up. When a second card is turned:
  - If the two match, they stay face up for good and can't be clicked again (`disabled`).
  - If not, both stay visible for 600 ms and then turn face down. Clicks during that pause are ignored.
- A counter `Moves: 3` counts pairs turned over.
- When every pair is found, show `You won in 6 moves!` and a **Play again** button that resets the moves and deals a fresh deck face down.

## Edge cases

- Clicking the same card twice doesn't count as picking two cards.
- Clicking a matched card does nothing.

## What the tests look for

| Element | How it's found |
|---|---|
| Cards | buttons named `Card 1` … `Card 12` (`aria-label`), in deck order; their text shows the value only when face up or matched |
| Moves | text `Moves: 0` |
| Win | text `You won in 6 moves!` and a `Play again` button |

Tests use a deck like `["A", "B", "C", "D", "E", "F", "A", "B", "C", "D", "E", "F"]` and real timers.
