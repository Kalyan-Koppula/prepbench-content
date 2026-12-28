---
title: Debounced Autocomplete
difficulty: Medium
order: 8
category: Async & data fetching
tags: [debounce, race-conditions, combobox, aria]
frequency: high
hints:
  - 'Keep the input''s text and the term you search for apart. Typing updates both; choosing a suggestion updates only the text, so it doesn''t trigger another search.'
  - 'Debounce with a timeout you clear on every keystroke. Number each request and drop any response whose number isn''t the latest.'
  - 'Track the highlighted option as an index. Its option gets `aria-selected="true"` and its id goes in the input''s `aria-activedescendant`.'
---

Build a country search box that suggests matches as you type, without sending a request on every keystroke.

Search with the provided function. It returns a promise of matching names; tests replace it with their own version, so always call it through `window`:

```js
window.searchCountries ??= (query) => /* … resolves to e.g. ["India", "Indonesia"] */
```

## Requirements

- An input labelled **Country**. 300 ms after the user stops typing, call `window.searchCountries(trimmedText)`.
- While a search is pending, show `Loading…`. Show the results as a list of options. If there are none, show `No results`; if the search rejects, show `Something went wrong`.
- Keyboard: **ArrowDown** / **ArrowUp** move the highlight through the options (wrapping around), **Enter** chooses the highlighted one, **Escape** closes the list.
- Clicking an option chooses it. Choosing fills the input with the option and closes the list, without starting another search.
- Clearing the input closes the list and doesn't search.

## Edge cases

- Responses can arrive out of order. A slow response for an earlier query must never replace the results for a newer one.
- Typing `ind` quickly sends one request for `ind`, not three.

## What the tests look for

| Element | How it's found |
|---|---|
| Input | `role="combobox"` labelled `Country`, with `aria-expanded` and `aria-activedescendant` |
| Suggestions | `role="listbox"` containing `role="option"` items; the highlighted one has `aria-selected="true"` |
| Status | text `Loading…`, `No results` or `Something went wrong` |

Tests type with `input` events and send keys as `keydown` on the input.
