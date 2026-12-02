---
order: 20
title: "Regular Expressions"
summary: "Compile regular expressions with regex() and raw strings to test, match, extract capture groups, find all occurrences, and replace text."
tags: [regex, strings, pattern-matching]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Write a regex to extract `#hashtags` from a sentence using `.find_all(...)`."
  - "Use `.replace(text, replacement)` to redact digits in a phone number."
---

Dragon includes Rust-powered regular expressions via the built-in **`regex(pattern)`** constructor. Pair it with **raw strings (`r"..."`)** so backslashes like `\d` and `\w` never need double escaping.

Available methods on a compiled regex:
- `.test(text)` — returns `True` if the pattern matches anywhere in `text`
- `.match(text)` — returns the first matched substring (or `null`)
- `.find_all(text)` — returns a list of all non-overlapping matches
- `.groups(text)` — returns captured groups from the first match
- `.replace(text, replacement)` — replaces matches with `replacement`
