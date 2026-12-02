---
order: 11
title: "Functions, Defaults & Named Arguments"
summary: "Define reusable functions with func, specify default parameter values, and call functions using named arguments."
tags: [functions, defaults, named-arguments]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Reorder the named arguments in `connect(...)` and confirm the result stays identical."
  - "Omit `return` in a helper function and check that it returns `null`."
---

Functions are declared with the **`func`** keyword. Dragon supports two ergonomics features that make APIs (including `dragon/ui` widgets) especially readable:

- **Default parameters:** `func greet(name, greeting = "Hello")` uses the default whenever the argument is omitted or `null`.
- **Named arguments:** call parameters by name in any order using `key: value` syntax, e.g. `connect(host: "db.local", tls: True)`.
