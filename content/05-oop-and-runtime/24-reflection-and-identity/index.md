---
order: 24
title: "Runtime Reflection & Identity"
summary: "Inspect instances dynamically with class_name(), is_a(), has_attr(), set_attr(), and pointer-identity checks via same()."
tags: [oop, reflection, class_name, is_a, same]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Check `is_a(child, Parent)` on a 3-level inheritance hierarchy."
  - "Compare two distinct instances with identical fields using `same(a, b)`."
---

Dragon includes lightweight runtime introspection helpers that frameworks (including `dragon/ui`) use to inspect objects dynamically:

- **`class_name(obj)`** — returns the class name string of an instance.
- **`is_a(obj, Class)`** — checks whether `obj` is an instance of `Class` (or any subclass).
- **`has_attr(obj, name)`** / **`set_attr(obj, name, val)`** — test and dynamically set attributes by string name.
- **`same(a, b)`** — returns `True` only if `a` and `b` point to the exact same object in memory.
