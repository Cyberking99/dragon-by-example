---
order: 39
title: "Native Compilation, Structs & C FFI"
summary: "Define C-aligned binary structs with struct, manipulate raw memory buffers with mem, call native libraries via ffi, and compile Dragon to C with --native."
tags: [systems, native, ffi, struct, mem]
verify: stdout
runCommand: "dragon main.dgn   # Native compile: dragon -c main.dgn -o app --native"
tryIt:
  - "Compile a standalone native binary with `dragon -c hello.dgn -o hello --native`."
  - "Load `libm.so.6` (Linux) via `ffi.loadlib` and call C's `cos` function."
---

Beyond the bytecode VM, Dragon provides low-level interop and ahead-of-time C transpilation:

- **`struct`** defines C-aligned binary layouts (`struct.def`, `struct.create`, `struct.set`, `struct.get`).
- **`mem`** allocates and reads/writes raw byte buffers (`mem.alloc`, `mem.write_byte`, `mem.read_byte`, `mem.write_int`, `mem.read_int`).
- **`ffi`** dynamically loads `.so`/`.dll`/`.dylib` shared libraries (`ffi.loadlib`, `ffi.def`, `ffi.call`).
- **Native compilation:**
  - `dragon -c app.dgn -o app --native` transpiles Dragon to C and compiles an executable with `gcc`/`clang`.
  - `dragon -c lib.dgn -o mylib --native --lib` builds a shared library (`.so`/`.dll`/`.dylib`).
