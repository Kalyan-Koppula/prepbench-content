**Key insight:** six inputs, one value. Keep the digits in one array, make each box a controlled view of its slot, and route typing, autofill and paste through a single `fillFrom(index, characters)` helper that also decides where focus goes next.

## Approach

1. **State.** `digits: string[6]` and refs to the six inputs.
2. **Typing.** Strip non-digits from the box's new value. Empty → clear the slot. Otherwise `fillFrom(i, value)`, which writes the characters into `i, i+1, …` and focuses the box after the last one written. The same path handles a phone's SMS autofill, which drops the whole code into the first box.
3. **Backspace.** Filled box: clear it, stay. Empty box: clear the previous box and move there. `preventDefault()` because you're managing the value yourself.
4. **Arrows** move focus; `preventDefault()` stops the caret moving inside the one-character box.
5. **Paste.** `preventDefault()`, read `e.clipboardData.getData("text")`, strip non-digits, `fillFrom(i, digits)`. Extra digits past the last box are dropped.
6. **Completion** is derived: `digits.every(Boolean)`.
7. **Selecting on focus** (`e.target.select()`) makes typing over an existing digit replace it.

## Accessibility and mobile

- `aria-label="Digit 3 of 6"` on each box, inside a `<fieldset>` with a `<legend>` describing the whole code.
- `inputmode="numeric"` shows the number pad; `autocomplete="one-time-code"` on the first box lets iOS and Android offer the code from a text message.
- Avoid `type="number"`: it allows `e`, `+`, `-`, and shows spinners.

## Pitfalls

- `maxLength={1}` alone: it blocks SMS autofill and still lets a second digit through when the box isn't empty in some browsers.
- Moving focus with `setTimeout` hacks instead of calling `.focus()` on the next ref.
- Backspace that only clears and never moves back, so users have to click into the previous box.
- Storing six separate state variables.

## Follow-ups

- Call an `onComplete(code)` prop once (and only once) when all six are filled, then verify with an API and show an error state that clears the boxes.
- Configurable length and an alphanumeric mode.
- Mask the digits for a PIN (`type="password"` per box, or `-webkit-text-security`).
- One hidden input with six visual "boxes" instead: simpler state, trickier styling. What are the trade-offs?
