---
order: 18
title: "Maps & Dictionaries"
summary: "Store key-value pairs in maps using literal syntax or hashmap(), read with dot or bracket notation, and iterate keys and values."
tags: [collections, maps, hashmap, dictionaries]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Write a word-frequency counter using a map over `text.split(\" \")`."
  - "Check what `.get(\"missing\")` returns and supply a fallback with `??`."
---

Maps associate string keys with arbitrary Dragon values. You can create them with literal braces `{ key: value }` or `hashmap()`.

- Access fields cleanly via **dot syntax** (`user.name`) or **bracket / method syntax** (`user["name"]`, `user.get("name")`, `user.set("k", v)`).
- Inspect entries with `.keys()`, `.values()`, `.contains(key)`, `.remove(key)`, `.clear()`, and `.length`.
- Iterate pairs directly with `for k, v in map { ... }`.

> [!NOTE]
> Map iteration order is hash-based and not guaranteed to be insertion-ordered; sort `.keys()` when you need deterministic display order.
