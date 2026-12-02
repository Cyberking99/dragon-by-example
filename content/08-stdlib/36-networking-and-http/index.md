---
order: 36
title: "Networking & HTTP (net)"
summary: "Spin up an embedded HTTP server with net.start_http_server and make GET/POST requests with net.http_get and net.http_post."
tags: [stdlib, net, http, server, client]
verify: pattern
runCommand: "dragon main.dgn"
expectPatterns:
  - "^GET /hello status: 200$"
  - "^GET /hello body: Hello from Dragon HTTP!$"
  - "^POST /echo status: 201$"
  - "^POST /echo body: echo:ping-dragon$"
tryIt:
  - "Return JSON from a `/api/status` route using `json.encode(...)` and `{ \"Content-Type\": \"application/json\" }`."
  - "Inspect `req.query` on a URL like `http://127.0.0.1:18923/hello?name=Ada`."
---

The **`net`** module includes both an HTTP client/server and raw TCP socket helpers:

- **HTTP server:** `net.start_http_server(port, func(req, res) { ... })` runs in a background thread. `req` provides `method`, `path`, `body`, `headers`, `query`; `res.send(body, status, headers)` sends the response.
- **HTTP client:** `net.http_get(url)` and `net.http_post(url, body)` return a map with `{ status, body }`.
- **TCP sockets:** `net.socket_server`, `net.socket_connect`, `net.socket_send`, `net.socket_read`, `net.socket_close`.
