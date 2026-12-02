---
order: 32
title: "Math & Time"
summary: "Compute roots, powers, rounding, ranges, and inspect structured timestamps and elapsed milliseconds with math and time."
tags: [stdlib, math, time, timestamps]
verify: pattern
runCommand: "dragon main.dgn"
expectPatterns:
  - "^sqrt\\(144\\) = 12$"
  - "^pow\\(2, 10\\) = 1024$"
  - "^range\\(0, 5\\) = \\[0, 1, 2, 3, 4\\]$"
  - "^unix seconds: \\d+$"
  - "^date_now: \\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2} \\(year \\d{4}\\)$"
  - "^elapsed ms: \\d+$"
tryIt:
  - "Use `math.random()` in a loop to simulate 10 dice rolls from `1` to `6`."
  - "Measure how many milliseconds a recursive function takes using `now_ms()`."
---

Two everyday standard library modules:

- **`math`** provides `sqrt`, `pow`, `abs`, `floor`, `ceil`, `round`, `sin`, `cos`, `log`, `min`, `max`, `range`, and `random`, alongside the built-in constants `PI` and `E`.
- **`time`** provides `time.now()`, `time.unix()`, `time.date_now()` (returns a map `{ year, month, day, hour, minute, second, str }`), `time.date(ts)`, and `time.sleep_ms(ms)` — plus the global **`now_ms()`** millisecond clock.
