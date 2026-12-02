---
order: 27
title: "Modules & Multi-File Imports"
summary: "Split Dragon code across multiple files and import built-in or local modules with import, aliases (as), and wildcard imports (as *)."
tags: [modules, import, multi-file, namespaces]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Add a `clamp(v, lo, hi)` function to `utils.dgn` and call it from `main.dgn`."
  - "Switch `import \"utils\" as u` to `import \"utils\" as *` to bring exports directly into scope."
---

Dragon supports three import styles for both built-in standard library modules and local `.dgn` files:

- **`import math`** or **`import "math"`** — loads a module under its own name.
- **`import "utils" as u`** — binds a local file (`utils.dgn`) under an explicit namespace alias (`u`).
- **`import "utils" as *`** — imports exported names directly into the current scope (note: in `dragon/ui` app builds, names starting with `_` stay private to their file).
