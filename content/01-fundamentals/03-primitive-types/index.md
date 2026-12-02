---
order: 3
title: "Primitive Types & Conversions"
summary: "Explore Dragon's core runtime types, inspect them with typeof(), and convert cleanly between numbers, strings, and characters."
tags: [types, typeof, conversion, primitives]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Check what `typeof([1, 2])` and `typeof({ a: 1 })` return."
  - "Use `ord()` and `chr()` to shift a character by +1 in ASCII."
---

Dragon's primitive values are:

| Type | Examples | `typeof(v)` |
| --- | --- | --- |
| Number (64-bit float) | `42`, `3.14`, `-7` | `"number"` |
| String (UTF-8) | `"Dragon"`, `'hi'` | `"string"` |
| Boolean | `True`, `False` | `"bool"` |
| Null | `null` | `"null"` |

Built-in converters let you move explicitly between types: `int()`, `float()`, `str()`, `parse_int()`, `parse_float()`, `ord()`, and `chr()`.

> [!NOTE]
> Booleans in Dragon are capitalized: **`True`** and **`False`** (like Python), while the absence of a value is lowercase **`null`**.
