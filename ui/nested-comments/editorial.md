**Key insight:** store comments **flat** (`{ id, parentId }`) and derive the tree for rendering. Adding a reply is an append, deleting is a filter or a map, and nothing has to walk into nested arrays to update something deep.

## Approach

1. **Source of truth:** the flat array. A derived `Map<parentId, Comment[]>` (rebuilt when the array changes, `useMemo` in React) gives each comment its replies in original order.
2. **Recursive rendering.** `Thread` renders `<li><article>…own content and buttons…</article><ul>…child Threads…</ul></li>`. Keeping the replies *outside* the article means each article contains only its own controls, which keeps both the DOM and the tests unambiguous.
3. **Counts.** `countBelow(id) = Σ (1 + countBelow(child))`. Because it's derived, adding a reply updates every ancestor's count automatically.
4. **UI state** lives beside the data: a `Set` of collapsed ids and the id of the comment being replied to. Replying to a collapsed comment removes it from the set, so the new reply is visible.
5. **Delete.**
   - Has replies → mark it `deleted` (render `[deleted]`, no author or actions); the conversation below stays readable.
   - No replies → filter it out. Then, if its parent is a `deleted` placeholder with no replies left, remove that too (recursively).

## Why not nested state?

With `{ ..., replies: [...] }` every update needs a recursive copy of the path from the root to the node (`updateIn`). It works, but it's where interview solutions get buggy: mutating a nested array in place, or losing a branch while copying. A normalised list plus a derived index is the pattern Redux and most APIs use.

## Pitfalls

- Rendering replies inside the parent's `<article>`, so `article` queries and screen-reader landmarks include every descendant.
- Counting only direct replies when the label promises all of them.
- Deleting a parent and its whole subtree silently: decide the behaviour and say it out loud in the interview.
- `dangerouslySetInnerHTML` / `innerHTML` for comment text.
- Unbounded indentation at depth 20: cap the indent or switch to "Continue this thread →" past a depth.

## Follow-ups

- Edit a comment in place; optimistic updates with rollback when the API fails.
- Lazy-load deep replies ("Load 12 more replies").
- Votes and sorting siblings by score (sort per sibling group, not globally).
- A shared external store (`useSyncExternalStore` or context + reducer) so a header elsewhere can show the total count.
