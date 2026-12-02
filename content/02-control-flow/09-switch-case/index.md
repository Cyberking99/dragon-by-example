---
order: 9
title: "Switch & Case"
summary: "Match discrete values cleanly with switch, case, and default without manual break statements."
tags: [control-flow, switch, case, default]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Write a `switch` on HTTP status codes (`200`, `404`, `500`) returning human-readable descriptions."
  - "Test what happens when no `case` matches and no `default` branch is provided."
---

When branching on several exact values of the same expression, **`switch`** is cleaner than a long `if / elif` chain.

Unlike C, Dragon's `switch` cases **do not fall through** implicitly — each matched `case` runs its own block and exits the `switch` automatically. Include an optional **`default:`** clause to handle unmatched values.
