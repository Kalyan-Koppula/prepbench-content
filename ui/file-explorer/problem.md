---
title: File Explorer
difficulty: Medium
order: 14
category: Recursion & trees
tags: [recursion, trees, expand-collapse, aria]
frequency: high
hints:
  - 'Render a folder''s contents with the same component (or function) that renders the root. Pass the path down so every node knows its full path.'
  - 'Keep expanded folders as a set of paths, not a flag on each node. Collapsing a parent then doesn''t lose what was open inside it.'
  - 'Sort a copy of each folder''s children: folders first, then by name with `localeCompare` and `sensitivity: "base"`.'
---

Build a file-explorer sidebar for a nested folder structure. The data is in the starter; a node with `children` is a folder.

```js
const TREE = [
  { name: "src", children: [ { name: "components", children: [...] }, { name: "App.jsx" }, … ] },
  { name: "README.md" },
  …
]
```

## Requirements

- Show the tree as nested lists. Inside every folder (and at the top level), folders come first, then files, each group sorted by name ignoring case.
- Folders start collapsed. Clicking a folder toggles it open or closed; a closed folder's contents aren't shown.
- Collapsing a folder hides everything inside it. Opening it again shows its sub-folders as they were left.
- Clicking a file selects it: it's marked with `aria-current="true"` and the text `Selected: src/components/Button.jsx` (its full path) appears.
- **Expand all** opens every folder; **Collapse all** closes every folder.
- It works for any depth.

## Edge cases

- An empty folder can be opened and shows nothing inside.
- Two files with the same name in different folders are different files (select by path, not name).

## What the tests look for

| Element | How it's found |
|---|---|
| Folders | buttons named exactly the folder name, with `aria-expanded` (keep icons `aria-hidden`) |
| Files | buttons named exactly the file name; the selected one has `aria-current="true"` |
| Selection | text `Selected: <path>` |
| Controls | buttons `Expand all` and `Collapse all` |
