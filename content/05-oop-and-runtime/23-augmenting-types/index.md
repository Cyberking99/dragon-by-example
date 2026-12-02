---
order: 23
title: "Augmenting Existing Types"
summary: "Extend Dragon's built-in types (string, list, number, map, bytes) with your own methods using augment blocks."
tags: [oop, augment, extensions, methods]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Augment `string` with a `words()` method that trims and splits on spaces."
  - "Augment `list` with a `non_empty()` helper."
---

Dragon's **`augment`** declaration lets you attach custom extension methods directly onto built-in types (`string`, `number`, `list`, `map`, `bytes`) — similar to Kotlin extension functions or Swift extensions.

Inside an `augment` method, **`this`** refers to the receiver value on which the method was called.

> [!NOTE]
> Extensions registered by `augment` are scoped to the active VM execution context (for example, top-level script execution or within the function where `augment` runs).
