---
title: Stopwatch with Laps
difficulty: Easy
order: 5
category: Timers & effects
tags: [setInterval, cleanup, Date.now]
frequency: high
hints:
  - 'Don''t count ticks. Store when the current run started and how much time earlier runs added up to; elapsed is `before + (now - startedAt)`.'
  - 'Start an interval only while running, and always clear it when you stop (and, in React, when the component unmounts).'
  - 'A lap is just the elapsed time at the moment Lap was pressed; keep them in an array.'
---

Build a stopwatch that shows elapsed time to the hundredth of a second, with Start/Stop, Lap and Reset.

## Requirements

- The display starts at `00:00.00` and shows minutes, seconds and hundredths: `MM:SS.cc`.
- One button toggles between **Start** and **Stop**. Stopping freezes the display; starting again continues from where it stopped.
- **Lap** (only enabled while running) adds the current time to a list of laps, labelled `Lap 1`, `Lap 2`, … in the order recorded.
- **Reset** (only enabled while stopped) returns the display to `00:00.00` and clears the laps.
- The display updates at least every 50 ms while running.

## Edge cases

- Time is measured from the clock, not by counting interval ticks: a busy tab or a slow interval must not make it run slow.
- Starting and stopping repeatedly adds up each running period exactly once.

## What the tests look for

| Element | How it's found |
|---|---|
| Display | `role="timer"` whose text is `MM:SS.cc` |
| Start / Stop | one button named `Start` while stopped and `Stop` while running |
| Lap, Reset | buttons named `Lap` and `Reset`, `disabled` when not allowed |
| Laps | list items whose text contains `Lap 1`, `Lap 2`, … |

Tests use real timers and wait a few hundred milliseconds.
