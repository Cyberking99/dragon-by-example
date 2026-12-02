---
order: 1
title: "Hello World"
summary: "Your first Dragon program: printing output with show and showln, comments, and running scripts with the Dragon CLI."
tags: [basics, io, comments, cli]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Change the greeting to include your own name."
  - "Try passing multiple comma-separated values to `showln(...)`."
  - "Add a `/* multi-line comment */` explaining what your program prints."
---

Every Dragon program starts executing from top-level statements — you can write scripts directly or group your entry point inside a `func main()` function and call it at the bottom.

- **`showln(...)`** prints one or more values separated by spaces, followed by a newline.
- **`show(...)`** prints values **without** a trailing newline.
- Comments follow C/Rust style: `//` for single-line comments and `/* ... */` for block comments.
- Semicolons at the end of statements are optional; idiomatic Dragon omits them.

> [!TIP]
> Save the code below as `main.dgn` and run it directly with `dragon main.dgn`. Dragon compiles your script to bytecode and executes it on its built-in VM.
