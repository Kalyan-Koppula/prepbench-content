**Key insight:** let the browser tell you when the bottom is visible. An `IntersectionObserver` on a sentinel element after the list replaces scroll listeners and layout math, and a single "loading" flag that the observer callback can read stops duplicate requests.

## Approach

1. **Cursor.** Keep `{ page, loading, hasMore }` where the observer callback can read the *current* values. In React that's a ref: the callback is created once per observer, so state captured in its closure would be stale.
2. **Sentinel.** An empty `div` after the list, observed with `rootMargin: "200px"` so loading starts a little before the user hits the bottom.
3. **Load.** Return early if `loading` or `!hasMore`. Otherwise set `loading`, fetch `page + 1`, append, update `hasMore`, clear `loading` in `finally`.
4. **End.** When `hasMore` is false, disconnect the observer and remove the sentinel; show "You've reached the end".
5. **Errors.** Don't advance `page` on failure, so Retry fetches the same page.

## A subtle one: the sentinel that never leaves the screen

An observer only calls back when visibility *changes*. If page 1 is short and the sentinel is still on screen after it loads, nothing changes and nothing more ever loads. Re-observe after each page (`unobserve` + `observe`, or a new observer in a React effect keyed on the post count): a newly observed element is always reported once, so loading continues until the screen is full.

## React notes

- `loadRef.current = loadNext` each render lets the observer call the latest function without being recreated for every state change.
- The effect returns `io.disconnect()`, so the observer is cleaned up on unmount and before each re-observe.
- In development `StrictMode` runs mount effects twice; the `loading` guard makes the double initial load harmless.

## Pitfalls

- A `scroll` listener that reads `scrollTop + clientHeight >= scrollHeight` on every event: it runs constantly, forces layout and still double-fires without a guard.
- Guarding with React state instead of a ref: two observer callbacks in the same tick both see `loading === false`.
- `key={index}` on the posts. Appending is fine, but any insert or delete at the top breaks it.
- Never disconnecting, so the observer keeps a detached element (and its closure) alive.

## Follow-ups

- Thousands of posts: virtualise (render only what's on screen plus a buffer). How does that interact with the sentinel?
- Restore the scroll position when the user comes back from a post.
- Cursor-based pagination (`?after=<id>`) instead of page numbers: why is it better when new posts arrive at the top?
- Accessibility: `role="feed"` with `aria-busy` while loading, and a "Load more" button fallback for keyboard users who can't reach the footer.
