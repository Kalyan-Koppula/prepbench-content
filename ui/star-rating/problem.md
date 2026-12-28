---
title: Star Rating
difficulty: Easy
order: 4
category: Forms & events
tags: [forms, radio, hover-state, controlled]
frequency: high
hints:
  - 'Five radio inputs give you the keyboard behaviour, focus and screen-reader semantics of "pick one of five" for free; style the stars on top of them.'
  - 'Keep two numbers, the committed rating and the hovered one (or null). What you show is `hovered ?? rating`.'
  - '`mouseover` bubbles, so one listener on the group sees every star; leaving the group is a `mouseout` whose `relatedTarget` is outside it.'
---

Build a five-star rating input. Hovering previews a rating, clicking commits it, and a line of text describes the rating in words.

| Stars | Word |
|---|---|
| 1 | Poor |
| 2 | Fair |
| 3 | Good |
| 4 | Very good |
| 5 | Excellent |

## Requirements

- A group titled **Rate this product** holding five stars. Each star is a radio input labelled `1 star`, `2 stars` … `5 stars`.
- Clicking a star sets the rating. Stars up to and including the rating are filled.
- Hovering a star previews it: stars up to it are filled and the text shows its word. Moving the pointer out of the group goes back to the committed rating.
- A status line reads `No rating yet` until a star is chosen, then `<Word> (<n> of 5)`, e.g. `Good (3 of 5)`. While hovering it shows the hovered rating in the same format.
- A **Clear rating** button returns to no rating.

## Edge cases

- Hovering without clicking never changes the committed rating.
- After Clear, no radio is checked.

## What the tests look for

| Element | How it's found |
|---|---|
| Group | `role="group"` named `Rate this product` (a `<fieldset>` with a `<legend>`) |
| Stars | radios named `1 star` … `5 stars` |
| Status | text such as `No rating yet` or `Good (3 of 5)` |
| Clear | button named `Clear rating` |

Hover is a `mouseover` on a star's radio input (it bubbles); leaving is a `mouseout` on the group with no `relatedTarget`.
