**Key insight:** reduce every interaction to one operation: `moveCard(cardId, toColumn, beforeCardId | null)`. Drag and drop, the four Move buttons and even "add" are thin adapters over it, so there is only one piece of list logic to get right.

## Approach

1. **Normalised state.** `columns: [{ id, title, cardIds }]` plus `cards` by id. Order lives only in `cardIds`, and a card's data never moves.
2. **`moveCard`** removes the id from every column, *then* finds the index of `beforeId` in the target column and splices it in (or appends). Removing first is what makes same-column moves correct: the indices you compute are for the list without the dragged card.
3. **Drag and drop.**
   - `dragstart` on the card: `dataTransfer.setData("text/plain", id)` (also keep it in a ref/variable; some browsers hide `getData` until `drop`).
   - `dragover` on the column: `preventDefault()`. Without it the browser refuses the drop. Set the highlight here.
   - `drop` on the column: `event.target.closest("[data-card-id]")` tells you whether you landed on a card (insert before it) or on empty space (append).
   - `dragend` on the card fires whether or not a drop happened, so clear the highlight and the dragged id there.
4. **Move buttons.** Left/right append to the neighbouring column. Up inserts before the previous card; down inserts before the card *after next* (or at the end), because the moved card is removed before inserting. Disable each button when the move is impossible instead of silently doing nothing.
5. **Vanilla:** delegate every listener to the board container and re-render from state. Rebuilding the DOM then never loses handlers, and there's no per-card listener bookkeeping.

## Pitfalls

- Forgetting `preventDefault()` in `dragover`, so `drop` never fires.
- Computing the insertion index before removing the card, which puts a downward move one slot too far.
- Clearing the column highlight on `dragleave` when the pointer just moves onto a child card. Check `relatedTarget` against `currentTarget.contains(...)`.
- No keyboard path. HTML5 drag and drop is mouse-only; the Move buttons (or a "pick up with Space, arrows to move" mode) are the accessible alternative.
- Touch: HTML5 DnD doesn't fire on most mobile browsers. Mention pointer events (`pointerdown`/`pointermove`/`pointerup` + `elementFromPoint`) as the production answer.

## Follow-ups

- Persist to `localStorage` or an API, with an optimistic update and rollback on failure.
- Insert *after* a card when dropping on its lower half (compare `clientY` with the card's `getBoundingClientRect()` midpoint) and show a drop indicator line.
- Add/rename/delete columns; WIP limits that refuse a drop.
- Announce moves to screen readers through an `aria-live` region ("Write spec moved to Done, position 2 of 2").
- Large boards: virtualise long columns, and make sure the drag highlight doesn't re-render every card.
