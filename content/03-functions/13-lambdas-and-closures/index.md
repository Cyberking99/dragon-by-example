---
order: 13
title: "Arrow Lambdas & Closures"
summary: "Write concise inline functions with (x) => expr or anonymous func(...) expressions, and capture enclosing lexical state in closures."
tags: [functions, lambdas, closures, functional]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Create two independent counters from `make_counter(start, step)` and verify their state never collides."
  - "Use a closure to build a `make_multiplier(factor)` function factory."
---

Functions are **first-class values** in Dragon — you can store them in variables, pass them as arguments, and return them from other functions.

Two inline forms exist:
- **Arrow lambdas:** `(x) => x * x` or `(a, b) => a + b` for concise single-expression functions.
- **Anonymous `func` expressions:** `func(x) { ... }` when you need multiple statements or local bindings.

Both capture variables from their enclosing lexical scope, forming **closures**.
