---
order: 12
title: "Variadic Functions (...rest)"
summary: "Accept an arbitrary number of positional arguments as a list using the ...rest parameter syntax."
tags: [functions, variadic, rest-parameters]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Write a `max_of(...values)` function that returns `null` when given zero arguments."
  - "Combine two leading named parameters with a trailing `...items` rest list."
---

Prefixing the final parameter of a function with **`...`** collects all remaining positional arguments into a standard Dragon list.

Variadic functions pair naturally with leading required parameters — for example, a logger taking a `level` followed by `...parts`.
