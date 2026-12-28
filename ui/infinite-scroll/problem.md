---
title: Infinite Scroll Feed
difficulty: Medium
order: 9
category: Async & data fetching
tags: [IntersectionObserver, pagination, loading-states]
frequency: high
hints:
  - 'Put an empty "sentinel" element after the last post and watch it with an `IntersectionObserver`; when it comes into view, load the next page.'
  - 'Guard with a "loading" flag that the observer callback can read (a ref in React), so two callbacks in a row can''t fetch the same page twice.'
  - 'When `hasMore` is false, stop observing (remove the sentinel). Keep the page number next to the flag so Retry fetches the same page again.'
---

Build a feed that loads more posts as you scroll to the bottom.

Fetch pages with the provided function. Pages start at 1; tests replace it with their own version:

```js
window.fetchPosts ??= (page) => /* … resolves to { items: [{ id, title }], hasMore: true } */
```

## Requirements

- Load page 1 when the page opens and show each post's title as an item in a list.
- When the bottom of the list scrolls into view, load the next page and append its posts. Use an `IntersectionObserver` on an element after the list.
- Show `Loading…` while a page is loading.
- When a response has `hasMore: false`, show `You've reached the end` and never fetch again.
- If a request fails, show `Couldn't load posts` and a **Retry** button that fetches the same page again.

## Edge cases

- The observer can fire several times while a page is still loading; only one request may go out per page.
- Disconnect the observer when it's no longer needed (React: on unmount).

## What the tests look for

| Element | How it's found |
|---|---|
| Posts | list items whose text is the post title |
| Status | `Loading…`, `You've reached the end`, `Couldn't load posts` |
| Retry | button named `Retry` |

The tests replace `window.IntersectionObserver` with a fake that records what you observe and lets them report it as visible. Your code should create the observer with `new IntersectionObserver(callback)`, call `observe(element)`, and check `entry.isIntersecting` in the callback.
