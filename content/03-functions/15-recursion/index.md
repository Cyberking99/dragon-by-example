---
order: 15
title: "Recursion & Memoization"
summary: "Solve self-similar problems recursively and accelerate overlapping subproblems with a closure-backed memoization cache."
tags: [functions, recursion, memoization, algorithms]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Increase `fib_memo(35)` to `fib_memo(50)` and observe how fast the cached version stays."
  - "Write a recursive `flatten(nested)` function for arbitrarily deep nested lists."
---

Functions in Dragon can call themselves recursively. When a recursive algorithm recomputes the same inputs many times (like Fibonacci), caching results in a Dragon map (**memoization**) turns exponential work into linear time.
