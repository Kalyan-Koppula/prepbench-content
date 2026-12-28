**Key insight:** the board is the only state. Whose turn it is (count the marks), the winner (check eight lines) and a draw (nine marks, no winner) are all derived from it on every render, so they can never disagree with what's on screen.

## Approach

1. **State.** `board: (null | 'X' | 'O')[9]`. Not `xIsNext`, not `winner`: both follow from the board.
2. **Winning lines** as data: three rows, three columns, two diagonals, as index triples. `winnerOf(board)` returns the mark that fills any line.
3. **Moves.** Ignore the click if the game is over or the cell is taken; otherwise write the next mark immutably (`map`), which also keeps an undo history cheap.
4. **Status** is one expression: winner, else draw, else next player. Check the winner first, so a win on the ninth move isn't reported as a draw.
5. **Cells** are buttons with `aria-label="Row 2, column 3"`, so screen-reader users know where they are; the mark is the button's text.

## React vs vanilla

The vanilla version builds the nine buttons once and `render()` only rewrites their text; one delegated listener on the board reads `data-index`. In React, the same derived values are computed at the top of the component.

## Pitfalls

- Keeping `xIsNext` in state and toggling it even when the click was ignored, so a click on a taken cell skips a turn.
- Checking for a draw before checking for a winner.
- Hard-coding eight `if` statements instead of a list of lines; it's harder to extend to 4×4 or connect-four.

## Follow-ups

- Undo and time travel: keep `history: Board[]` and a `step` index, as in the React tutorial.
- Highlight the winning line (return the line, not just the mark, from `winnerOf`).
- An N×N board where K in a row wins: generate the lines, or scan from the last move only.
- A computer opponent with minimax.
- Arrow-key navigation inside the grid (`role="grid"` with roving tabindex).
