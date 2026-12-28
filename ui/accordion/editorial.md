**Key insight:** model the open sections as a list of ids, ordered by when they were opened. "Single mode" is just a rule that the list holds at most one id, and switching modes becomes `open.slice(-1)`.

## Approach

1. **State.** `open: string[]` and `multiple: boolean`. Don't store a separate `isOpen` per section; it's `open.includes(id)`.
2. **Toggle.** If the id is open, filter it out. Otherwise append it in multiple mode, or replace the list with `[id]` in single mode.
3. **Markup.** Each header is a `<button>` inside a heading (so screen-reader users can jump between headings), with `aria-expanded` and `aria-controls`. Each panel is `role="region"` with `aria-labelledby` pointing at its button.
4. **Hiding.** Use the `hidden` attribute (or don't render). It removes the panel from the accessibility tree and from the Tab order, so focus can't land on a link inside a closed panel.

## Animating height

`height: auto` can't be transitioned directly. Options, from simplest:

- `display: grid; grid-template-rows: 0fr → 1fr` with `transition: grid-template-rows`, and an inner `overflow: hidden` wrapper. Pair it with `inert` (or `visibility: hidden` after the transition) so collapsed content isn't focusable.
- Measure `scrollHeight` and animate `max-height` to that number.
- `interpolate-size: allow-keywords` lets newer browsers transition to `height: auto`.

Whatever you choose, respect `prefers-reduced-motion`.

## Pitfalls

- A `<div onClick>` header: no keyboard support, no button semantics.
- Hiding with `max-height: 0` alone: the content is still read by screen readers and still focusable.
- Two separate state variables (`openId` for single mode, `openIds` for multiple) that drift apart when the mode changes.

## Follow-ups

- Native `<details>`/`<summary>`: what you get for free (keyboard, semantics) and what's harder (single mode needs the `name` attribute or JS).
- A controlled API: `<Accordion value={open} onChange={setOpen} multiple>`.
- Arrow-key navigation between headers (optional in the WAI-ARIA pattern).
- Deep-link to a section with `#returns` and open it on load.
