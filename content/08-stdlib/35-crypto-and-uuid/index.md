---
order: 35
title: "Cryptography & UUIDs"
summary: "Hash with SHA-256/HMAC, derive keys via PBKDF2, encrypt/decrypt authenticated payloads with AES-256-GCM, and generate UUID v4 identifiers."
tags: [stdlib, crypto, sha256, aes, hmac, pbkdf2, uuid]
verify: pattern
runCommand: "dragon main.dgn"
expectPatterns:
  - "^sha256: [0-9a-f]{64}$"
  - "^hmac:   [0-9a-f]{64}$"
  - "^key bytes: 32$"
  - "^decrypted: Dragon secrets stay safe!$"
  - "^uuid v4: [0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"
tryIt:
  - "Try decrypting with a different password/key inside `try/catch` to see AES-256-GCM tamper detection fail safely."
  - "Compare `crypto.sha256`, `crypto.sha512`, and `crypto.md5` digest lengths."
---

The built-in **`crypto`** module provides modern primitives backed by audited Rust crates (`sha2`, `hmac`, `pbkdf2`, `aes-gcm`), and **`uuid`** generates random v4 identifiers:

- **Digests & MACs:** `crypto.sha256`, `crypto.sha512`, `crypto.md5`, `crypto.hmac_sha256(key, data)`
- **Key derivation:** `crypto.pbkdf2(password, salt, iterations, key_len)`
- **Authenticated encryption:** `crypto.aes_encrypt(data, key_32_bytes)` and `crypto.aes_decrypt(ciphertext, key_32_bytes)` (AES-256-GCM with random 12-byte nonce)
- **Randomness & IDs:** `crypto.random_bytes(n)` and `uuid.v4()`
