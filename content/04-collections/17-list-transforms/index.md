---
order: 17
title: "Functional List Pipelines"
summary: "Transform and query lists declaratively with map, filter, reduce, find, any, all, flat, zip, unique, sum, and sort_by."
tags: [collections, lists, map, filter, reduce, functional]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Chain `.filter()`, `.map()`, and `.sum()` to compute the sum of squares of odd numbers."
  - "Use `.sort_by((u) => u.score)` to sort a list of user maps."
---

Dragon lists ship with a rich functional toolkit out of the box — no external utility library required:

- **Transform:** `.map(fn)`, `.filter(pred)`, `.reduce(fn, init)`, `.flat()`, `.zip(other)`, `.unique()`
- **Query:** `.find(pred)`, `.any(pred)`, `.all(pred)`, `.first()`, `.last()`, `.sum()`
- **Custom ordering:** `.sort_by(key_fn)`
