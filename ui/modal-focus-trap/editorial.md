**Key insight:** a modal is mostly *focus management*. Showing a box is easy; what interviewers check is that focus goes in, stays in, and comes back out to where it started, and that Escape and the backdrop behave.

## Approach

1. **Semantics.** `role="dialog"`, `aria-modal="true"` and `aria-labelledby` pointing at the title. The screen reader announces "Delete your account?, dialog".
2. **On open,** remember `document.activeElement` (the opener) and focus the first focusable element. For a destructive confirmation, that's Cancel: an accidental Enter shouldn't delete anything.
3. **Trap.** On `keydown` inside the dialog, for Tab, collect the focusable elements; if Shift+Tab is pressed on the first, focus the last, and if Tab is pressed on the last, focus the first. In between, let the browser do its normal thing.
4. **Close** on Escape, Cancel, and a click whose `target` is the backdrop itself (`e.target === e.currentTarget`). Without that check, every click inside the dialog bubbles up and closes it.
5. **On close,** focus the opener again. In React, doing it in the effect's cleanup means it happens however the modal unmounts.

## Native `<dialog>`

In a real browser, `<dialog>` with `showModal()` gives you most of this: the top layer, an inert background, Escape to close, and focus restoration in recent browsers. Mention it; it's often the best answer in production. The tests here run in jsdom, which doesn't implement `showModal`, which is why the question asks for the hand-built version, and knowing how to build it is the point of the exercise.

## Pitfalls

- Moving focus into the dialog but never back: keyboard users are dumped at the top of the page.
- Trapping by re-focusing on `focusout`, which fights the browser and breaks screen-reader virtual cursors.
- A static list of focusable elements captured at open time; the content may change.
- The background staying interactive. Add `inert` to the page content behind the modal (or use `<dialog>`), and lock body scroll.
- `onClick` on the backdrop without the target check.

## Follow-ups

- Make it a reusable `useFocusTrap(ref)` hook, or a `<Modal>` rendered in a portal (`createPortal(…, document.body)`) so parent `overflow: hidden` or `z-index` can't clip it.
- Stacked modals: Escape closes only the top one (the `stopPropagation` matters here).
- Prevent the page behind from scrolling, and restore the scroll position.
- Animate in and out without breaking focus (focus after the element is visible).
