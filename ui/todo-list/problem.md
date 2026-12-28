---
title: Todo List
difficulty: Easy
order: 1
category: State & lists
tags: [state, lists, localStorage]
frequency: high
hints:
  - 'Keep one array of `{ id, text, done }` plus the current filter. The visible list and the "items left" count are derived from those two; don''t store them.'
  - 'Give each todo an id that can''t collide (a counter or `crypto.randomUUID()`); two todos added in the same millisecond must not share a `Date.now()` id.'
  - 'Read the saved list once when the app starts and write it back whenever the array changes.'
---

Build a todo list: add a task, tick it off, delete it, and filter the list by All, Active or Completed.

## Requirements

- A text input and an **Add** button. Clicking Add, or pressing Enter in the input, adds the trimmed text as a new todo and clears the input.
- Each todo shows a checkbox to mark it done (done todos are struck through) and a delete button.
- Three filter buttons, **All**, **Active** and **Completed**, choose which todos are shown. The current one is marked with `aria-pressed="true"`.
- A live count of the todos not yet done: `1 item left`, `3 items left`.
- The list survives a page reload (`localStorage`, key `todos`).

## Edge cases

- Empty or whitespace-only input adds nothing.
- Text is shown as text: `<b>hi</b>` appears literally, never as markup.
- Adding two todos quickly gives both their own id: ticking one must not tick the other.

## What the tests look for

| Element | How it's found |
|---|---|
| Input | labelled `New todo` (a `<label>` or `aria-label`) |
| Add button | button named `Add` |
| Each todo | a list item (`<li>`) in a list |
| Its checkbox | checkbox labelled with the todo's text |
| Its delete button | button named `Delete <text>`, e.g. `Delete Buy milk` |
| Filters | buttons named `All`, `Active`, `Completed` |
| Count | text such as `2 items left` |

Enter is sent as a `keydown` event on the input.
