---
title: Accordion
difficulty: Easy
order: 3
category: Component API & a11y
tags: [aria, conditional-rendering, state]
frequency: high
hints:
  - 'Store the open section ids as an array, ordered by when they were opened. Single mode is then "an array of at most one".'
  - 'Each header is a real `<button>` inside a heading, with `aria-expanded`; its panel is `hidden` when closed.'
  - 'When "Allow multiple open" is switched off, keep only the last id in the array.'
---

Build an FAQ accordion with four sections. Each header expands or collapses its panel. A checkbox switches between "one section at a time" and "any number open".

| Section | Panel text |
|---|---|
| Shipping | `Orders ship within 2 business days.` |
| Returns | `Return unused items within 30 days for a full refund.` |
| Warranty | `Every bag is covered for two years against defects.` |
| Payment | `We accept cards, UPI and net banking.` |

## Requirements

- All sections start collapsed.
- Clicking a header toggles its section: open if closed, closed if open.
- By default only one section is open at a time: opening one closes the one that was open.
- A checkbox **Allow multiple open** (unchecked at first). When checked, sections open and close independently.
- Unchecking it leaves at most one section open: the one opened most recently.

## Edge cases

- Clicking an open section's header in single mode closes it, leaving none open.
- Panels have different lengths; a smooth height animation is a nice extra but not required.

## What the tests look for

| Element | How it's found |
|---|---|
| Headers | buttons named `Shipping`, `Returns`, `Warranty`, `Payment`, with `aria-expanded` |
| Panels | `role="region"` named after its header (`aria-labelledby`) |
| Collapsed panels | not rendered, or have the `hidden` attribute |
| Mode switch | checkbox labelled `Allow multiple open` |
