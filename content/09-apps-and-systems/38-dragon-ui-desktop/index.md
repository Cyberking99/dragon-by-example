---
order: 38
title: "Desktop GUI Apps (Linux & Windows)"
summary: "Build a native desktop split-pane app with Input, Clipboard, Prefs, Toast, and launch it with dragon run --platform linux."
tags: [ui, desktop, linux, windows, webkit, prefs]
verify: ui-dump
runCommand: "dragon run --platform linux   # or --backend browser"
tryIt:
  - "Scaffold a fresh desktop project with `dragon create my_notes --platforms linux`."
  - "Run with `--backend browser` on minimal Linux environments without GTK3/WebKitGTK dev headers."
---

With `"platforms": ["linux", "windows"]` in `package.json`, Dragon compiles your `dragon/ui` app to a native shared library (`libdragon_app.so` on Linux, `dragon_lib.dll` on Windows) hosted inside a native desktop window.

On **Linux**, `dragon run --platform linux` automatically selects:
- **`webkit` backend** (GTK3 + WebKitGTK, zero TCP ports, `dragon://` in-process URI scheme, native `GtkFileChooserNative`, `GtkClipboard`, `libsoup`) when dev headers are installed.
- **`browser` backend** (zero-dependency pure POSIX C host opening a frameless `--app=` window over an authenticated `127.0.0.1:0` socket) automatically as a fallback or when `--backend browser` is passed.

App preferences (`Prefs`) are stored automatically under `$XDG_DATA_HOME/<app>/dragon_docs`.
