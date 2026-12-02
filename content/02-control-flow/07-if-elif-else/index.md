---
order: 7
title: "Conditionals (if / elif / else)"
summary: "Branch program logic with if, elif, and else, and understand Dragon's truthiness rules."
tags: [control-flow, if, elif, else, truthiness]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Add a condition for multiples of 15 in a classic FizzBuzz classifier."
  - "Test how `\"\"`, `0`, `null`, and `[]` behave inside an `if` condition."
---

Conditionals in Dragon use `if`, `elif`, and `else` with curly-brace blocks. Parentheses around the condition are optional (`if x > 0 { ... }` and `if (x > 0) { ... }` are both valid).

### Truthiness

In boolean contexts:
- **Falsy:** `False`, `null`, `0`, empty string `""`
- **Truthy:** `True`, non-zero numbers, non-empty strings, lists, maps, functions, and objects
