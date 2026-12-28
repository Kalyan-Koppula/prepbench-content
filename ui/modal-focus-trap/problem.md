---
title: Modal Dialog with Focus Trap
difficulty: Medium
order: 11
category: Component API & a11y
tags: [focus-management, aria, keyboard, dialog]
frequency: high
hints:
  - 'Remember the element that had focus before opening, move focus into the dialog, and put it back when the dialog closes.'
  - 'Handle `keydown` on the dialog. For Tab, find the first and last focusable elements; wrap only at the ends and let the browser handle the rest.'
  - 'Close on a backdrop click only when the click''s target is the backdrop itself, not something inside the dialog.'
---

Build a confirmation dialog for a destructive action. It must be fully usable from the keyboard: focus goes into it, can't escape it while it's open, and comes back to the button that opened it.

## Requirements

- A **Delete account** button opens a modal dialog titled **Delete your account?** with the text `This can't be undone.` and two buttons, **Cancel** and **Delete**.
- When the dialog opens, focus moves to **Cancel** (the safe choice).
- Focus is trapped: **Tab** on the last button moves to the first, **Shift+Tab** on the first moves to the last.
- **Escape**, **Cancel** and a click on the backdrop close the dialog. Clicks inside the dialog don't.
- When the dialog closes, focus returns to the **Delete account** button.
- **Delete** closes the dialog and shows `Account deleted`.

## Edge cases

- The dialog isn't in the page (or is hidden) while closed.
- Clicking the dialog's own text or padding must not count as a backdrop click.

## What the tests look for

| Element | How it's found |
|---|---|
| Trigger | button named `Delete account` |
| Dialog | `role="dialog"` with `aria-modal="true"`, named by its title (`aria-labelledby`) |
| Backdrop | the dialog's parent element, covering the page |
| Buttons | `Cancel` and `Delete` inside the dialog |
| Result | text `Account deleted` |

Use a `div` with `role="dialog"` rather than `<dialog>.showModal()`: the tests run in jsdom, which doesn't implement `showModal`. Keys are `keydown` events on the focused element.
