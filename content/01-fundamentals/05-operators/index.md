---
order: 5
title: "Operators & Null Coalescing"
summary: "Arithmetic, compound assignments, logical word operators, ternary expressions, bitwise operators, and null coalescing (??)."
tags: [operators, null-coalescing, ternary, bitwise]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Compare `0 ?? 42` versus `0 or 42` to see how `??` differs from truthy fallback."
  - "Use bitwise shifts `1 << 8` to compute powers of two."
---

Dragon combines readable word-based logical operators (`and`, `or`, `not`) with concise modern expression operators:

- **Arithmetic & compound:** `+`, `-`, `*`, `/`, `%`, `+=`, `-=`, `*=`, `/=`
- **Comparison:** `==`, `!=`, `<`, `<=`, `>`, `>=`
- **Logical (short-circuiting):** `and`, `or`, `not`
- **Ternary:** `condition ? when_true : when_false`
- **Null coalescing (`??`):** returns the left operand unless it is `null`, in which case it evaluates and returns the right operand.
- **Bitwise:** `&`, `|`, `^`, `<<`, `>>`
