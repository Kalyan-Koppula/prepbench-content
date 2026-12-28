**Key insight:** three separate problems hide in this question: *when* to search (debounce), *which* response to trust (race conditions), and *how* to expose the list (the ARIA combobox pattern). Solve each with one small mechanism and keep them apart.

## Approach

1. **Two strings.** `text` is what the input shows; `term` is what you search for. Typing sets both. Choosing a suggestion sets only `text`, so it never triggers a fresh search and the list stays closed.
2. **Debounce.** In React, an effect on `term` starts a 300 ms `setTimeout` and its cleanup clears it, so every keystroke cancels the previous timer. In vanilla, clear and restart one timer variable in the `input` handler.
3. **Races.** Increment a counter for every new search (and when the user chooses or clears). Each request remembers its number and drops its response if the number is no longer the latest. `AbortController` does the same job when the API accepts a signal, and also cancels the network work.
4. **States.** `idle | loading | done | error`, plus the results. `No results` is `done` with an empty array, which is different from "haven't searched".
5. **Combobox ARIA.** The input has `role="combobox"`, `aria-controls` (the listbox id), `aria-expanded`, and `aria-activedescendant` pointing at the highlighted option's id. Focus never leaves the input; the highlight is virtual.
6. **Keyboard.** ArrowDown/ArrowUp change an index with wrap-around, Enter chooses `results[active]`, Escape closes. `preventDefault()` on the arrows stops the caret jumping to the start or end of the text.
7. **Mouse.** `mousedown` + `preventDefault()` on the list keeps focus in the input; `click` chooses.

## Pitfalls

- Debouncing the *rendering* (the input lags) instead of the *request*.
- Trusting whichever response arrives last. With variable latency, typing `in` → `ind` can show results for `in`.
- Choosing an option by setting the search term, which immediately searches for the chosen name and reopens the list.
- A status message inside the `listbox`: only `option`s belong there. Put status text in a separate `role="status"` element.
- Using `onBlur` to close the list: it fires before the option's click and the click is lost. That's what the `mousedown` trick is for.

## Follow-ups

- Cache results per query (a `Map`) so backspacing is instant.
- Highlight the matched part of each option with `<mark>`, safely (split the string; don't inject HTML).
- A minimum query length, and a "Search for “xyz”" fallback option.
- Throttle vs debounce: which fits a live search box, which fits a scroll handler?
- Pull the debounce out into a `useDebouncedValue(term, 300)` hook.
