---
order: 8
title: "Loops (while, do, for ... in)"
summary: "Iterate with while, do...while, for...in over lists and ranges, indexed iteration, break, and continue."
tags: [loops, while, do-while, for, break, continue]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Use `math.range(1, 20, 2)` or a `continue` guard to print only odd numbers."
  - "Iterate over a nested 2D list using two `for` loops."
---

Dragon provides three loop constructs:

- **`while cond { ... }`** — repeats while the condition holds.
- **`do { ... } while cond`** — executes the body at least once before checking the condition.
- **`for item in collection { ... }`** — iterates over lists, ranges (`math.range`), or maps. Use **`for i, item in list`** to receive both the zero-based index and the element.

Use **`continue`** to skip to the next iteration and **`break`** to exit the innermost loop early.
