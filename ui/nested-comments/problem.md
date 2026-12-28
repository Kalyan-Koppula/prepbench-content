---
title: Nested Comments
difficulty: Hard
order: 15
category: Recursion & trees
tags: [recursion, normalized-state, forms, trees]
frequency: high
hints:
  - 'Keep comments flat (`{ id, parentId, … }`) as the source of truth and derive a `parentId → children` map for rendering. Updates stay simple and immutable.'
  - 'One recursive `Thread` renders a comment, its form and, unless collapsed, a list of `Thread`s for its replies. Count descendants recursively too.'
  - 'Deleting: if the comment has replies, replace it with a placeholder; otherwise remove it, and then check whether its parent was a childless placeholder that should go as well.'
---

Build a comment thread where any comment can be replied to, to any depth. The starter has the comments as a flat list: each has a `parentId` (`null` for top-level comments).

```js
const COMMENTS = [
  { id: 1, parentId: null, author: "Maya", text: "Has anyone tried the new build?" },
  { id: 2, parentId: 1, author: "Leo", text: "Yes, startup is much faster." },
  …
]
```

## Requirements

- Render the comments as a tree: replies under their parent, in their original order, at any depth. Show each comment's author and text.
- Each comment has a **Reply** button. It opens a text box labelled `Reply to <author>` with **Post reply** and **Cancel** buttons. Posting adds the reply (author `You`) as the parent's last reply and closes the box. Blank replies are ignored.
- A comment with replies has a button `Hide 3 replies` (counting all replies below it, at every depth; `1 reply` when there's one). Clicking it hides them and the button becomes `Show 3 replies`.
- **Delete** removes a comment with no replies. A comment that has replies is replaced by the text `[deleted]` (no author, no Reply or Delete) and its replies stay. When the last reply under a `[deleted]` comment is deleted, the placeholder goes too.
- At the bottom, a text box labelled `New comment` and a **Post comment** button add a top-level comment by `You`.

## Edge cases

- Adding a reply updates every ancestor's reply count.
- Replying to a collapsed comment shows its replies again, including the new one.
- Comment text is shown as text, never as HTML.

## What the tests look for

| Element | How it's found |
|---|---|
| A comment | an `<article>` holding that comment's author, text and its own buttons only |
| Its thread | the `<li>` that contains the article and, after it, a nested list of replies |
| Buttons | `Reply`, `Delete`, `Hide 3 replies` / `Show 3 replies` inside the article; `Post reply`, `Cancel`, `Post comment` |
| Text boxes | labelled `Reply to <author>` and `New comment` |

Put the replies list *after* the article inside the `<li>`, not inside the article.
