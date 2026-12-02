---
order: 28
title: "Package Projects (package.json)"
summary: "Structure a multi-file Dragon CLI project with package.json and launch it with dragon run."
tags: [packages, package-json, project-structure, cli]
verify: stdout
runCommand: "dragon run"
tryIt:
  - "Change `\"main\"` in `package.json` to point to a second entry script and run `dragon run`."
  - "Add a `"platforms": ["linux"]` key when converting a project to a `dragon/ui` app."
---

Any folder containing a **`package.json`** with a `"main"` (or `"entry"`) field can be executed directly with **`dragon run`** — no need to type the script path each time.

This same manifest format scales up to multi-platform `dragon/ui` apps by adding `"platforms": ["android", "ios", "windows", "linux"]`.
