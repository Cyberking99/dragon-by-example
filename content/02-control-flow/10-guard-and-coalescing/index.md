---
order: 10
title: "Guard Clauses & Short-Circuit Idioms"
summary: "Write flat, readable functions using early returns and short-circuiting with and, or, and ??."
tags: [control-flow, short-circuit, guards, idioms]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Verify that the right-hand side of `True or expensive()` is never invoked."
  - "Refactor a nested `if` validation function into flat guard clauses."
---

Dragon evaluates **`and`**, **`or`**, and **`??`** lazily from left to right: the right-hand side is **never executed** if the left-hand side already determines the result.

Combining short-circuit operators with **guard clauses** (early `return` on invalid inputs) keeps your business logic shallow and easy to follow.
