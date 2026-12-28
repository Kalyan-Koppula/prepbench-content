**Key insight:** there is one number. The bar's width, the `aria-valuenow`, the `45%` text and the "complete" state are all read from it, and every way of changing it (typing, the simulated upload, Cancel) goes through one clamping setter.

## Approach

1. **Semantics.** `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`, labelled by visible text through `aria-labelledby`. The native `<progress>` element works too and gives you the role for free; a `div` is used here because it's easier to style consistently.
2. **One setter.** `setValue(v)` clamps to 0..100. Input handling parses with `Number.parseFloat` and ignores `NaN`, so clearing the field or typing `e` doesn't reset the bar.
3. **Simulated upload.** Store the interval id (a ref in React, a variable in vanilla) so both Cancel and "reached 100" can clear it. Disable Start while it runs, so a double click can't start two intervals.
4. **Status text** in an `aria-live="polite"` region; screen readers announce "Upload complete".

## React notes

The interval's callback uses the functional update `setValue(v => clamp(v + 10))`; reading `value` directly would capture the value from when the interval started and add 10 to 0 forever. An effect stops the timer once the value reaches 100, and an unmount cleanup clears it.

## Pitfalls

- Updating the width but not `aria-valuenow`, so assistive tech sees a bar stuck at 0.
- Clamping only in the input handler, so the timer pushes the value to 110.
- Starting a new interval without clearing the old one.
- Announcing every 10% step loudly: `aria-live="assertive"` here would be noisy.

## Follow-ups

- Several uploads at once, each with its own bar, with at most three running concurrently (a queue).
- Real progress from `XMLHttpRequest.upload.onprogress` (fetch can't report upload progress yet).
- An indeterminate state (no `aria-valuenow`) while the server processes the file.
- Animate with CSS `transform: scaleX()` instead of `width` to avoid layout work.
