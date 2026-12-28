**Key insight:** a rating is "choose one of five", which is exactly what a radio group is. Build on five native radios and you get keyboard support (arrow keys), focus handling, form submission and correct screen-reader output without writing any of it; the stars are just styling.

## Approach

1. **Markup.** A `<fieldset>` with a `<legend>`, and five `<label>`s each wrapping a visually hidden `<input type="radio">`, an `aria-hidden` star glyph and a visually hidden "3 stars" text. Hide the inputs with a clip-based class, not `display: none`, or they stop being focusable.
2. **State.** `rating` (committed, 0 = none) and `hovered` (number or `null`). Render from `shown = hovered ?? rating`. Using `??` rather than `||` matters if 0 ever becomes a hover value.
3. **Hover.** React: `onMouseEnter` on each label and `onMouseLeave` on the fieldset. Vanilla: one `mouseover` listener on the fieldset (it bubbles), and a `mouseout` that ignores moves between children by checking `group.contains(e.relatedTarget)`. `mouseenter`/`mouseleave` don't bubble, so they can't be delegated.
4. **Status text** in an `aria-live="polite"` region, so the change is announced.

## Pitfalls

- Five `<span onClick>` stars: no keyboard, no semantics, no form value.
- Storing "filled" per star instead of deriving it from one number.
- Clearing the hover on every `mouseout`, which flickers as the pointer crosses from one star to the next (the event fires when moving between children).
- `display: none` on the radios, which removes them from the Tab order.

## Follow-ups

- Controlled and uncontrolled API: `value`/`onChange` with a `defaultValue` fallback (see the machine-coding guide's worked example).
- Half stars: ten radios with half-width labels.
- Read-only mode: `disabled` on the fieldset, and no hover.
- Visible focus: `label:has(input:focus-visible)` outlines the focused star.
