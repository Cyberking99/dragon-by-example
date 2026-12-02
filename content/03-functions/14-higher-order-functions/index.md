---
order: 14
title: "Higher-Order Functions"
summary: "Compose functions into reusable pipelines by accepting and returning functions."
tags: [functions, higher-order, composition, functional]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Write a `pipe(value, ...fns)` helper that threads a value through any number of transforms."
  - "Build a `negate(predicate)` helper that flips a boolean predicate function."
---

A **higher-order function** either accepts a function as a parameter or returns a new function. Because Dragon closures are lightweight and first-class, you can build clean transformation pipelines without boilerplate classes.
