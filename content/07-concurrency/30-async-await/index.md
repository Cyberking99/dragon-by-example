---
order: 30
title: "Async Functions & Promises"
summary: "Write asynchronous workflows with async func, await, and Promise .then() / .catch() chaining."
tags: [concurrency, async, await, promises]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Chain two `.then(...)` handlers onto an `async func` call."
  - "Combine `async func` with `await net.http_get(...)` to fetch data asynchronously."
---

Marking a function **`async func`** causes it to return a **Promise**. Use **`await`** to suspend until a promise resolves and unwrap its value.

Promises also expose **`.then(fn)`** for chaining resolved values and **`.catch(fn)`** for recovering from rejected promises (errors raised inside an `async func`).
