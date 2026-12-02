---
order: 21
title: "Classes, init & this"
summary: "Define classes with constructors (func init), instance fields via this, and methods — instantiate with new ClassName(...) or ClassName(...)."
tags: [oop, classes, init, this, new]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Add a `withdraw(amount)` method to `BankAccount` that refuses overdrafts."
  - "Try instantiating `BankAccount(...)` both with and without the `new` keyword."
---

Dragon supports class-based object-oriented programming:

- Define a class with **`class Name { ... }`**.
- **`func init(...)`** is the constructor; assign instance fields on **`this`**.
- Instantiate with either `new Point(3, 4)` or the shorter `Point(3, 4)` call syntax (both work identically).
- Named arguments work in constructors too!
