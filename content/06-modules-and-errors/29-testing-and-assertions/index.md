---
order: 29
title: "Writing Reusable Tests in Dragon"
summary: "Build a lightweight assertion and test-suite helper in pure Dragon using closures, try/catch, and non-zero exit codes."
tags: [testing, assertions, quality, cli]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Intentionally break one assertion to observe the failure report and non-zero exit behavior."
  - "Add an `assert_raises(fn)` helper that passes only when `fn()` raises an error."
---

Because Dragon has closures, `try`/`catch`, and `exit(code)`, writing a tiny, zero-dependency test harness takes under 25 lines and plugs straight into CI pipelines.
