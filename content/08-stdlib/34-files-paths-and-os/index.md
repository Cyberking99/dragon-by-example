---
order: 34
title: "Filesystem, Paths & OS"
summary: "Read, write, append, and manage files with file, manipulate paths cleanly with path, and inspect host environment details with os."
tags: [stdlib, file, path, os, io]
verify: pattern
runCommand: "dragon main.dgn"
expectPatterns:
  - "^joined: notes/todo\\.md$"
  - "^parts: dir=notes base=todo\\.md ext=\\.md$"
  - "^exists after write: True$"
  - "^line 1: Hello Dragon$"
  - "^line 2: Second line$"
  - "^exists after delete: False$"
  - "^env DRAGON_DEMO: enabled$"
  - "^host: .+ / .+$"
tryIt:
  - "Use `os.listdir(\".\")` to list every entry in the current working directory."
  - "Write binary bytes with `file.write_bytes(...)` and read them back with `file.read_bytes(...)`."
---

Dragon's **`file`**, **`path`**, and **`os`** modules cover everyday CLI and scripting tasks:

- **`file`**: `write`, `read_all`, `append`, `exists`, `delete`, `mkdir`, `rmdir`, `rename`, `is_dir`, `read_bytes`, `write_bytes`
- **`path`**: `join`, `basename`, `dirname`, `extname`, `is_absolute`, `resolve`
- **`os`**: `arch`, `family`, `cwd`, `chdir`, `listdir`, `getenv`, `setenv`, `system`
