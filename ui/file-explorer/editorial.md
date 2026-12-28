**Key insight:** the tree is recursive, so the rendering is too: one component (or function) renders a list of nodes, and a folder renders its children by calling it again. Keep *which folders are open* outside the data, as a set of paths.

## Approach

1. **Paths as ids.** Each node's id is its full path (`src/components/Button.jsx`). Names repeat across folders; paths don't.
2. **Expanded set.** `Set<string>` of open folder paths. Toggling adds or deletes one path. Collapsing `src` doesn't delete `src/components`, so reopening `src` shows `components` still open.
3. **Sorting.** For each list, sort a copy: folders before files (`Number(isFolder(b)) - Number(isFolder(a))`), then `localeCompare(…, { sensitivity: "base" })` so `README.md` sorts among the r's, not before every lowercase name.
4. **Recursion.** `<Tree nodes parent … />` maps sorted nodes; folders render a `<button aria-expanded>` and, when open, a nested `<Tree>` with `parent = path + "/"`.
5. **Expand all** is a recursive walk that collects every folder path; **Collapse all** is an empty set.
6. **Selection** is one path in state; the selected file gets `aria-current="true"`.

## Accessibility

Nested lists with disclosure buttons (`aria-expanded`) are simple and fully accessible. The full WAI-ARIA `tree` pattern (`role="tree"`/`treeitem`, arrow keys to move, Right/Left to open/close, typeahead) is better for large trees but much more work; mention it as the next step rather than half-implementing it, since a `role="tree"` without its keyboard model is worse than plain lists.

## Pitfalls

- Storing `isOpen` on the data nodes: mutating props, and losing state when the data reloads.
- Keys by name: two `index.js` files in different folders collide.
- Sorting in place (`nodes.sort`), which mutates the source tree on every render.
- `case-sensitive` comparison putting `README.md` before `app.js`.

## Follow-ups

- The full ARIA tree keyboard model.
- Lazy-load a folder's children from an API on first expand (loading state per folder).
- Rename, create and delete, including the case of moving a file with drag and drop.
- Thousands of nodes: flatten the visible tree into a list and virtualise it.
- Persist the expanded set in `localStorage`.
