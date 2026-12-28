**Key insight:** a stopwatch is a clock reading, not a counter. Store `before` (time banked by earlier runs) and `startedAt` (when the current run began); the elapsed time is `before + (Date.now() - startedAt)`. The interval only decides how often you *repaint*, so a throttled or late interval can't make the time wrong.

## Approach

1. **State.** `running`, `before`, `startedAt`, `laps`. In React, `before`/`startedAt` live in refs (they don't drive rendering on their own) and a `now` state value ticks to trigger re-renders.
2. **Start.** Record `startedAt = Date.now()` and start an interval (25 ms is plenty for hundredths on screen).
3. **Stop.** Add the current run to `before` and clear the interval.
4. **Lap** pushes the current elapsed value. **Reset** zeroes `before` and the laps.
5. **Format** once, in one function: hundredths → `MM:SS.cc` with `padStart`.

## The effect, in React

```js
useEffect(() => {
  if (!running) return
  const id = setInterval(() => setNow(Date.now()), 25)
  return () => clearInterval(id)
}, [running])
```

The cleanup runs when `running` flips to false *and* on unmount, so there is never an orphaned interval. Keeping the interval's callback free of state reads (it only calls `setNow`) avoids stale closures entirely.

## Pitfalls

- `setElapsed(e => e + 10)` every 10 ms: background tabs throttle timers to once a second or less, and the stopwatch runs slow.
- Starting a second interval on a double click because the old id wasn't cleared.
- Forgetting the cleanup, so the interval keeps calling `setState` after unmount.
- Using `performance.now()` in one place and `Date.now()` in another.

## Follow-ups

- A countdown timer: store the deadline, display `max(0, deadline - now)`, and fire once when it reaches zero.
- Show each lap's split (difference from the previous lap) and highlight the fastest and slowest.
- Repaint with `requestAnimationFrame` instead of `setInterval`. What happens in a background tab?
- Persist a running stopwatch across reloads: store `startedAt` and `before` in `localStorage`.
