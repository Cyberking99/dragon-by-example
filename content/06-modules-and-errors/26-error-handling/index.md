---
order: 26
title: "Error Handling (try / catch / finally)"
summary: "Throw custom errors with raise, recover with try/catch, and guarantee cleanup with finally — even across return, break, and nested exceptions."
tags: [errors, try, catch, finally, raise]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Raise a structured map `{ code: 400, msg: \"bad input\" }` and inspect its fields in `catch (err)`."
  - "Test how `finally` still runs when a `try` block executes `return` or `continue`."
---

Dragon handles recoverable runtime failures with **`try` / `catch` / `finally`** and **`raise`**:

- **`raise value`** unwinds the call stack until the nearest enclosing `catch` handler.
- **`catch (err)`** binds the thrown value so you can inspect or re-throw it.
- **`finally`** **always** runs when leaving the `try` block — whether normally, via `return`, via `break`/`continue`, or after a `raise`.
