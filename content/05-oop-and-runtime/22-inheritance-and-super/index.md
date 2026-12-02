---
order: 22
title: "Inheritance & super"
summary: "Extend base classes with extends, delegate constructor setup with super.init(...), and override methods polymorphically."
tags: [oop, inheritance, extends, super, polymorphism]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Add a `Triangle` subclass extending `Shape` with its own `area()` implementation."
  - "Call `super.describe()` inside a subclass method to build on the base description."
---

Use **`extends`** to inherit fields and methods from a parent class. Inside a subclass:

- Call **`super.init(...)`** to run the parent constructor.
- Redefine any parent method name to **override** its behavior.
- Instances of different subclasses can be stored in the same list and dispatched polymorphically.
