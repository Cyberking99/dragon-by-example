---
order: 40
title: "Bare-Metal Dragon (--baremetal)"
summary: "Compile Dragon into a freestanding OS-less image for x86-64, RISC-V 64, or AArch64 using hardware I/O (hw) and cooperative tasks (task)."
tags: [systems, baremetal, kernel, qemu, riscv, x86_64]
verify: static
runCommand: "dragon -c main.dgn -o kernel --baremetal --arch riscv64"
tryIt:
  - "Explore `baremetal/README.md` and `examples/baremetal_shell.dgn` in the Dragon repository."
  - "Boot a compiled RISC-V 64 image directly inside `qemu-system-riscv64 -machine virt -nographic -bios none -kernel kernel.elf`."
---

Dragon includes a freestanding **`--baremetal`** target that compiles Dragon code to C without libc or an operating system, targeting **x86-64**, **RISC-V 64**, or **AArch64** (used to build the Vaelis OS project).

In bare-metal mode, two special hardware modules replace standard OS services:
- **`import hw`** — direct hardware access (`hw.millis()`, `hw.peek8(addr)`, `hw.poke8(addr, val)`).
- **`import task`** — lightweight cooperative multitasking (`task.spawn(fn, arg)`, `task.count()`).

> [!NOTE]
> Because `hw` and `task` target bare hardware (or QEMU), this program is compiled with `--baremetal` rather than executed on the desktop VM.
