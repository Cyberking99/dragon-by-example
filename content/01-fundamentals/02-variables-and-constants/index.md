---
order: 2
title: "Variables & Constants"
summary: "Declare dynamic variables with plain assignment or var, and lock read-only values with const."
tags: [variables, const, var, dynamic-typing]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Uncomment a reassignment to `MAX_RETRIES` to see Dragon's runtime error on `const` mutation."
  - "Rebind a variable from a number to a string and check `typeof(...)` before and after."
---

Dragon is **dynamically typed**: variables hold values of any type and do not require type annotations.

- Plain assignment (`score = 10`) creates a variable in the current scope or updates an existing one.
- `var` is accepted as an optional keyword for explicit declarations (`var count = 0`).
- **`const`** declares a read-only binding — attempting to reassign a `const` aborts execution with `Cannot reassign constant '...'`.

> [!NOTE]
> Constants are written in `UPPER_SNAKE_CASE` by convention. Note that `const` prevents rebinding the variable itself, just like JavaScript's `const`.
