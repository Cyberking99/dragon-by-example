---
order: 19
title: "Bytes & Base64 Encoding"
summary: "Work with raw byte buffers via bytes(...) and encode or decode text payloads with the base64 module."
tags: [bytes, binary, base64, encoding]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Push ASCII byte values (`65`, `66`, `67`) onto an empty `bytes()` buffer and convert it with `.to_string()`."
  - "Encode a JSON string with `base64.encode` and decode it back."
---

When dealing with binary protocols, cryptography, or file I/O, Dragon provides a mutable **`bytes`** buffer type alongside the built-in **`base64`** standard library module.

- `bytes("text")` or `bytes([72, 105])` constructs a byte buffer.
- `.length`, `.push(byte)`, and `.to_string()` inspect and convert buffers.
- `import base64` provides `base64.encode(str)` and `base64.decode(str)`.
