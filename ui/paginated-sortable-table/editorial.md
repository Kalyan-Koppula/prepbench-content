**Key insight:** store the *inputs* (filter text, sort column and direction, page number) and derive the *output* (the five rows on screen) with a pipeline: filter → sort → paginate. Nothing about the visible rows is ever stored, so they can't go stale.

## Approach

1. **State.** `filter: string`, `sort: { key, direction } | null`, `page: number`.
2. **Pipeline,** in this order:
   - Filter: case-insensitive `includes` on name or department.
   - Sort: on a *copy* (`[...rows].sort`), with `a - b` for numbers and `localeCompare` for strings, multiplied by ±1 for the direction. `Array.prototype.sort` is stable, so ties keep their original order.
   - Paginate: `pages = max(1, ceil(n / 5))`, clamp the page into range, then `slice`.
3. **Sort cycle.** Same column: ascending → descending → `null`. Different column: ascending.
4. **Reset to page 1** whenever the filter or the sort changes; otherwise a user on page 3 filters down to one page of results and sees nothing.
5. **Accessibility.** Sort controls are `<button>`s inside the `<th>`s, so they're keyboard reachable. `aria-sort` goes on the `th` of the sorted column only. Arrow glyphs are `aria-hidden` so the button is announced as "Salary", not "Salary up-pointing triangle".

## Pitfalls

- `EMPLOYEES.sort(...)` sorts the source array in place; "unsorted" can never come back.
- Sorting numbers as strings: `"98000" > "125000"`.
- Paginating *before* sorting, which sorts only the current page.
- Storing `visibleRows` in state and forgetting to recompute it on one of the three changes.
- Clamping only in the Next handler: a filter can leave `page` beyond the last page.

## Follow-ups

- Server-side sorting and paging: what goes in the URL (`?sort=salary:desc&page=2&q=sales`), and debounce the filter.
- 10,000 rows: memoise the pipeline (`useMemo`) and virtualise rows instead of paging.
- Multi-column sort (shift-click adds a secondary key).
- Row selection with a "select all on this page" checkbox in the header (an indeterminate state).
