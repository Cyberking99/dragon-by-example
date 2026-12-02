---
order: 37
title: "Cross-Platform UI with dragon/ui"
summary: "Build declarative, stateful apps with Component, Screen, TopBar, Col, Text, and Button — preview in browser or inspect with dragon ui-dump."
tags: [ui, dragon-ui, widgets, state, cross-platform]
verify: ui-dump
runCommand: "dragon preview   # or: dragon ui-dump --pretty"
tryIt:
  - "Add a `Reset` button beside `Add` using `Row([Button(...), Button(...)], gap: 12)`."
  - "Simulate a button press headlessly with `dragon ui-dump --tap h1 --pretty`."
---

Dragon ships a Flutter-inspired declarative UI framework (`import "dragon/ui" as *`) that compiles to native code for **Android, iOS, Windows, and Linux** — no interpreter or `.dgn` source ships in the built app.

- Subclass **`Component`** and define `state()` and `build(ctx, s)`.
- Call **`ctx.set({...})`** to update state and trigger a redraw.
- Chain layout modifiers directly on widgets: `.pad(16)`, `.centered()`, `.grow()`, `.bg(color)`, `.round(12)`.
- Use **`dragon preview`** for instant hot-reload development in a browser, or **`dragon ui-dump --pretty`** for headless frame inspection and CI testing.
