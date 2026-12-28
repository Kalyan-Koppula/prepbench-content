---
title: Tabs
difficulty: Easy
order: 2
category: Component API & a11y
tags: [aria, keyboard, conditional-rendering]
frequency: high
hints:
  - 'The only state is which tab is selected. Each tab''s `aria-selected`, `tabIndex` and its panel''s visibility all derive from it.'
  - 'Arrow keys change the selection and move focus. Keep a ref to each tab button (or query them) so you can call `.focus()` on the new one.'
  - 'Wire each tab and panel together with ids so the panel can be `aria-labelledby` its tab.'
---

Build a tab strip with three tabs, **Overview**, **Specs** and **Reviews**. Selecting a tab shows its panel and hides the others.

Panel text:

| Tab | Panel text |
|---|---|
| Overview | `A lightweight daypack for city commutes.` |
| Specs | `20 litres, 640 grams, recycled nylon.` |
| Reviews | `4.6 out of 5 from 212 reviews.` |

## Requirements

- Overview is selected when the page loads.
- Clicking a tab selects it. Exactly one tab is selected at a time.
- Keyboard, following the WAI-ARIA tabs pattern with automatic activation:
  - **ArrowRight** / **ArrowLeft** select the next / previous tab and move focus to it, wrapping around at the ends.
  - **Home** / **End** select the first / last tab.
- Only the selected tab is in the Tab order (`tabIndex` 0); the others have `tabIndex` -1.

## Edge cases

- Clicking the tab that is already selected changes nothing.
- Arrow keys only act while focus is on a tab.

## What the tests look for

| Element | How it's found |
|---|---|
| Tab strip | `role="tablist"` |
| Tabs | `role="tab"` named `Overview`, `Specs`, `Reviews`, with `aria-selected` |
| Panel | `role="tabpanel"` named after its tab (`aria-labelledby` the tab's id) |
| Hidden panels | not rendered, or have the `hidden` attribute |

Keys are sent as `keydown` events on the focused tab.
