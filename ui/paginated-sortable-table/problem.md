---
title: Data Table (Sort, Filter, Paginate)
difficulty: Medium
order: 10
category: Lists & derived state
tags: [derived-state, sorting, pagination, tables]
frequency: high
hints:
  - 'Store only the inputs: filter text, sort `{ key, direction }` or null, and page number. The visible rows come from a pipeline you run on every render.'
  - 'Filter, then sort, then slice the page. Changing the filter or the sort sends you back to page 1.'
  - 'Sort a copy (`[...rows].sort(...)`); compare numbers with subtraction and strings with `localeCompare`.'
---

Build a table of employees that can be filtered, sorted by any column and paged five rows at a time. The data is in the starter.

## Requirements

- Columns **Name**, **Department** and **Salary**. Show 5 rows per page, in the original order at first.
- Each column header has a sort button. Clicking cycles that column through ascending → descending → unsorted (original order). Clicking a different column starts it at ascending. Salary sorts numerically.
- The sorted column's header cell has `aria-sort="ascending"` or `"descending"`; the others have none (or `"none"`).
- A text input labelled **Filter** keeps rows whose name or department contains the text, ignoring case.
- **Previous** and **Next** buttons move between pages and are disabled at the first and last page. A label reads `Page 2 of 3`.
- Changing the filter or the sort returns to page 1.
- When nothing matches, show `No matching employees` and `Page 1 of 1`.

## Edge cases

- Ties keep their original order (a stable sort).
- Sorting never reorders the original data, so "unsorted" really is the original order.

## What the tests look for

| Element | How it's found |
|---|---|
| Rows | table rows with three cells; the first cell is the name |
| Sort buttons | buttons whose name starts with `Name`, `Department`, `Salary` (keep any arrow icon `aria-hidden`) |
| Sorted header | `columnheader` with `aria-sort` |
| Filter | input labelled `Filter` |
| Paging | buttons `Previous` / `Next`, text `Page 1 of 3` |
| Empty state | text `No matching employees` |
