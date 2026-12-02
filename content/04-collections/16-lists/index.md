---
order: 16
title: "Lists & In-Place Operations"
summary: "Create dynamic lists, access elements by index, mutate with push/pop/insert/remove_at, and slice, sort, reverse, or join values."
tags: [collections, lists, slice, sort]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Sort a list of words alphabetically and join them with `\", \"`."
  - "Use `.slice(start, end)` to copy a sub-range without mutating the original list."
---

Lists are ordered, dynamically sized collections written with square brackets `[1, 2, 3]` (or constructed via `list()`).

Common operations:
- **Length & membership:** `len(xs)` or `xs.length`, `xs.contains(v)`
- **Mutation:** `.push(v)`, `.pop()`, `.insert(idx, v)`, `.remove_at(idx)`, `.sort()`, `.reverse()`
- **Slicing & formatting:** `.slice(start, end)`, `.join(sep)`
