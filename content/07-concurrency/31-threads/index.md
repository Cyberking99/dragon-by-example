---
order: 31
title: "Multithreading (thread)"
summary: "Spawn parallel OS worker threads with thread.spawn(fn, args) and coordinate timing with sleep()."
tags: [concurrency, threads, parallel, sleep]
verify: pattern
runCommand: "dragon main.dgn"
expectPatterns:
  - "^Spawning 3 workers\\.\\.\\.$"
  - "worker 1 done"
  - "worker 2 done"
  - "worker 3 done"
  - "^All workers finished\\.$"
tryIt:
  - "Increase the worker count to 5 and vary each worker's `sleep(...)` duration to observe concurrent completion order."
  - "Use `time.sleep_ms(50)` for millisecond-precision pauses."
---

The **`thread`** module spawns real OS threads via **`thread.spawn(fn, args_list)`**.

> [!NOTE]
> Because threads run concurrently on OS cores, worker output lines can arrive in any order. Always sleep or synchronize before the main process exits if you want background workers to finish printing.
