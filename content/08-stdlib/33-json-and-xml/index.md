---
order: 33
title: "JSON & XML Parsing"
summary: "Serialize and deserialize Dragon maps/lists with json, and query XML document trees with xml.parse, find, find_all, and attr."
tags: [stdlib, json, xml, serialization]
verify: stdout
runCommand: "dragon main.dgn"
tryIt:
  - "Encode a nested list of maps with `json.encode(...)` and decode it back."
  - "Add a `<book>` element with an `author` attribute to the XML sample and extract it using `xml.attr(...)`."
---

Dragon has native support for both **JSON** and **XML** data formats:

- **`json`**: `json.encode(val)` and `json.decode(str)` convert seamlessly between JSON strings and Dragon maps/lists/primitives. Global `json_compact(val)` emits compact single-line JSON.
- **`xml`**: `xml.parse(str)` builds a map tree (`tag`, `attrs`, `text`, `inner_text`, `children`), with traversal helpers `xml.find(node, tag)`, `xml.find_all(node, tag)`, and `xml.attr(node, name)`.
