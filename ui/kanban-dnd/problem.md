---
title: Kanban Board with Drag and Drop
difficulty: Hard
order: 16
category: Drag & drop
tags: [drag-and-drop, normalized-state, a11y, events]
frequency: high
hints:
  - 'Normalise the board: `columns` each holding an ordered list of card ids, and `cards` by id. Every interaction becomes "move card X into column Y before card Z (or at the end)".'
  - 'Put the dragged card''s id in `dataTransfer.setData` on `dragstart`. Call `preventDefault()` on `dragover` so the column accepts the drop; on `drop`, `event.target.closest(...)` tells you which card you dropped on.'
  - 'Remove the card from its old place before you work out the insertion index, so moving within one column lands where you expect.'
---

Build a three-column task board. Cards can be dragged between and within columns, and moved with buttons for keyboard users.

Start with:

| To do | In progress | Done |
|---|---|---|
| Write spec | Build login | Set up repo |
| Design API | | |

## Requirements

- Three columns, **To do**, **In progress** and **Done**, each with a heading and a list of cards (the list is there even when empty).
- Cards are draggable (HTML5 drag and drop, no library):
  - Dropping a card on a column's empty space moves it to the end of that column.
  - Dropping it on another card inserts it just before that card, in either column.
  - A drag that ends without a drop changes nothing.
  - While dragging, highlight the column under the pointer.
- Every card also has **Move left**, **Move right**, **Move up** and **Move down** buttons. They're disabled where the move is impossible (no column to the left, already at the top, …).
- A text box labelled **New card** and an **Add card** button add a card to the end of To do. Blank titles are ignored.

## Edge cases

- Dropping a card on itself or in its current position leaves the order unchanged.
- Moving within a column: dragging the last card onto the first puts it first.

## What the tests look for

| Element | How it's found |
|---|---|
| Columns | `role="region"` named by its heading (a `<section aria-labelledby>`), each containing a `list` |
| Cards | list items with `draggable="true"`; the title is in its own element |
| Buttons | `Move left`, `Move right`, `Move up`, `Move down` inside each card; `Add card` |
| Input | labelled `New card` |

Tests fire `dragstart` on the card, then `dragover` and `drop` on the target list or card, then `dragend`, passing a `dataTransfer` object whose `setData`/`getData` work. Keeping the dragged id in a variable instead of `dataTransfer` also works.
