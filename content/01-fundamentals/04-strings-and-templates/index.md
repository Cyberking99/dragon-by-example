---
order: 4
title: "Strings, Templates & Formatting"
summary: "Interpolate expressions in backtick templates, write raw strings with r\"...\", format numbers with format(), and transform text with string methods."
tags: [strings, templates, format, raw-strings]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Try right-aligning a small price table by combining `format(\"{:.2f}\", price)` with `format(\"{:<10} {:>8}\", item, col)`."
  - "Split a CSV row with `.split(\",\")` and `.trim()` each field."
---

Dragon supports three string literal forms:

- **Double or single quotes** (`"hello"`, `'world'`) for standard strings with escape sequences (`\n`, `\t`, `\"`).
- **Backtick template strings** (`` `Hello ${name}` ``) that interpolate any Dragon expression inside `${...}` and can span multiple lines.
- **Raw strings** (`r"C:\new\path"`) that treat backslashes literally — especially handy for regular expressions and Windows paths.

For precision and alignment, use the built-in **`format()`** function (`{:.2f}`, `{:>8}`, `{:<8}`).
