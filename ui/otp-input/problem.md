---
title: OTP / PIN Input
difficulty: Medium
order: 12
category: Forms & events
tags: [refs, focus-management, keyboard, paste]
frequency: high
hints:
  - 'Keep the six digits in one array; each box is controlled by its slot. Keep refs to the inputs so you can move focus.'
  - 'Write one helper, "fill from box i with these characters", and use it for typing, autofill and paste.'
  - 'Backspace has two cases: a filled box clears itself; an empty box clears the previous one and moves there.'
---

Build a six-digit one-time-code input: six single-character boxes that behave like one field.

## Requirements

- Six text boxes labelled `Digit 1 of 6` … `Digit 6 of 6`, all empty at first.
- Typing a digit fills the box and moves focus to the next box. Anything that isn't a digit is ignored.
- **Backspace** in a filled box clears it and stays there. In an empty box, it clears the previous box and moves focus to it.
- **ArrowLeft** / **ArrowRight** move focus to the previous / next box.
- Pasting into any box spreads the digits from that box onward (ignoring non-digits, e.g. `12-34 56`), and focuses the box after the last one filled (or the last box).
- When all six boxes are filled, show `Code entered: 123456` (the digits in order).

## Edge cases

- Pasting more digits than there are boxes left fills to the end and drops the rest.
- A box never holds more than one digit.
- Nice to have: `inputmode="numeric"` and `autocomplete="one-time-code"` so phones offer the code from an SMS.

## What the tests look for

| Element | How it's found |
|---|---|
| Boxes | text boxes labelled `Digit 1 of 6` … `Digit 6 of 6` |
| Status | text `Code entered: 123456` once complete |

Typing is an `input` event with the box's new value; keys are `keydown` events; paste is a `paste` event whose `clipboardData.getData("text")` returns the pasted text.
