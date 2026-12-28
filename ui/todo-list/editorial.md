**Key insight:** the only real state is the array of todos and the current filter. The visible list and the "items left" count are derived from them on every render, so they can never drift out of sync.

## Approach

1. **State shape.** `todos: { id, text, done }[]` and `filter: 'All' | 'Active' | 'Completed'`. Keep the filters in a map of predicates (`{ All: () => true, Active: t => !t.done, … }`) so the buttons and the filtering share one source.
2. **Ids.** A counter seeded from the saved list (`max(id) + 1`) or `crypto.randomUUID()`. `Date.now()` collides when two todos are added in the same millisecond, and then toggling one toggles both.
3. **Updates are immutable.** `map` to toggle, `filter` to delete, spread to add. In React this is what makes the re-render happen; in vanilla it keeps `render()` a pure function of state.
4. **Persistence.** Read once at start-up (lazy `useState(load)` in React), write after every change (`useEffect` on `todos`, or a `commit()` helper in vanilla). Wrap `JSON.parse` in `try` so corrupt storage can't crash the app.

## React vs vanilla

- React: a controlled input, `onKeyDown` for Enter, and the whole list re-renders from state.
- Vanilla: one `state` object, one `render()` that rebuilds the list, and **one delegated click listener** on the `<ul>`. Per-row listeners would have to be re-attached on every render and leak if you forget.
- Vanilla must build rows with `createElement`/`textContent` (or escape the text). `innerHTML = \`<li>${text}</li>\`` lets a todo called `<img src=x onerror=…>` run code.

## Accessibility

- Wrap each checkbox in a `<label>` with the todo text, so the checkbox has a name and clicking the text toggles it.
- Icon-only delete buttons need `aria-label="Delete <text>"`.
- `aria-pressed` on the filter buttons tells screen readers which one is active; `aria-live="polite"` on the count announces changes.

## Pitfalls

- Using the array index as the React `key`: deleting a row shifts every key and React reuses the wrong `<li>`.
- Storing `visibleTodos` in state alongside `todos`, then forgetting to update one of them.
- Adding whitespace-only todos because the check ran on the untrimmed value.

## Follow-ups

- Edit a todo in place (double-click to edit, Enter to save, Escape to cancel).
- "Clear completed" and "Mark all done".
- Undo the last delete: keep a history stack, or move to `useReducer` so every action is replayable.
- 10,000 todos: virtualise the list and debounce the localStorage write.
