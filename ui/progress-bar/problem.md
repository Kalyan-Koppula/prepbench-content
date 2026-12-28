---
title: Upload Progress Bar
difficulty: Easy
order: 6
category: Timers & effects
tags: [aria, setInterval, clamping, derived-state]
frequency: medium
hints:
  - 'The progress value is the only state besides "is an upload running". The bar width, the text and the ARIA attributes all come from it.'
  - 'Clamp in one place (`Math.min(100, Math.max(0, n))`) and ignore input that isn''t a number.'
  - 'Keep the interval id somewhere you can reach from Cancel, and stop the interval when it reaches 100.'
---

Build an accessible progress bar for a simulated file upload. The value can be set directly, or an upload can be simulated that fills the bar over about a second.

## Requirements

- A progress bar labelled **Upload progress**, from 0 to 100, starting at 0. Its filled width matches the value.
- Text next to it shows the value as `45%`. At 100 it reads `Upload complete` instead.
- A number input labelled **Set progress** sets the value as you type. Values above 100 become 100, below 0 become 0; anything that isn't a number is ignored.
- **Start upload** resets to 0 and then adds 10 every 100 ms until it reaches 100. While an upload runs, Start upload is disabled.
- **Cancel** stops a running upload and resets the value to 0.

## Edge cases

- Reaching 100 stops the timer; nothing keeps ticking in the background.
- Cancel when nothing is running just resets to 0.

## What the tests look for

| Element | How it's found |
|---|---|
| Bar | `role="progressbar"` named `Upload progress`, with `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"` |
| Text | `45%`, or `Upload complete` at 100 |
| Input | number input labelled `Set progress` |
| Buttons | `Start upload` (disabled while running) and `Cancel` |

Tests use real timers; a full upload must finish within 2 seconds.
