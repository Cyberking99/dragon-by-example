---
order: 6
title: "CLI Arguments & Formatted Output"
summary: "Inspect command-line arguments via argv, format aligned tables with format(), and handle interactive prompts with readln()."
tags: [cli, argv, format, stdio]
verify: stdout
args: ["Ada", "3"]
runCommand: "dragon main.dgn Ada 3"
tryIt:
  - "Pass different arguments after `main.dgn` and inspect `argv`."
  - "Use `name = readln(\"Your name: \")` to prompt interactively in your terminal."
---

Dragon gives scripts direct access to standard I/O and process arguments:

- **`argv`** is a list of strings passed on the command line after the script name (or empty when none are passed).
- **`format(template, ...args)`** formats numbers and aligns columns cleanly.
- **`readln(prompt)`** reads a line from standard input interactively, and **`exit(code)`** terminates the process with an exit status.

> [!TIP]
> When running `dragon main.dgn Ada 3`, `argv` contains the script arguments so your tool can parse flags and positional values cleanly.
