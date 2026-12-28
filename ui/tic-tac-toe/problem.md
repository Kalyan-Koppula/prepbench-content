---
title: Tic-Tac-Toe
difficulty: Easy
order: 7
category: Game state
tags: [derived-state, game-logic, grid]
frequency: medium
hints:
  - 'The board is an array of 9 cells (`''X''`, `''O''` or `null`). Whose turn it is, the winner and a draw can all be computed from it.'
  - 'List the 8 winning lines as index triples and check each one.'
  - 'Once there is a winner (or a draw), ignore further clicks.'
---

Build a two-player tic-tac-toe game on a 3×3 grid. X always goes first.

## Requirements

- Nine cells in a 3×3 grid, all empty at the start.
- Clicking an empty cell places the current player's mark; players alternate X, O, X, …
- A status line shows `Next player: X` (or `O`) during the game, `Winner: X` (or `O`) when someone completes a row, column or diagonal, and `Draw` when the board is full with no winner.
- After the game ends, clicking cells does nothing.
- A **Restart** button empties the board and gives X the first move again.

## Edge cases

- Clicking a cell that's already taken changes nothing, and doesn't skip the turn.
- A win on the ninth move is a win, not a draw.

## What the tests look for

| Element | How it's found |
|---|---|
| Cells | buttons named `Row 1, column 1` … `Row 3, column 3` (`aria-label`); their text is `X`, `O` or empty |
| Status | text `Next player: X`, `Winner: O`, `Draw` |
| Restart | button named `Restart` |
