---
order: 25
title: "Garbage Collection & Reference Cycles"
summary: "Understand Dragon's mark-and-sweep VM garbage collector, break cyclic graphs safely, and trigger manual collection with gc()."
tags: [runtime, gc, memory, cycles]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Build a doubly-linked ring of 100 nodes in a loop and call `gc()` to collect unreachable cycles."
  - "Test closures that capture a cyclic map and verify live roots stay untouched after `gc()`."
---

Dragon manages memory automatically with a **mark-and-sweep garbage collector** integrated into the VM.

Reference counting alone leaks cyclic structures (such as `a.next = b; b.next = a`, or closures capturing a container that holds the closure). Dragon's cycle-collecting GC traces live roots on the VM stack, environments, and call frames, and safely reclaims unreachable cycles.

You can also trigger an explicit collection cycle at any time with **`gc()`**.
