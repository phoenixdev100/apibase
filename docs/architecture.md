# Architecture Overview

## High-Level Design

```
Client → HTTP Server → Middleware → Router → Handlers → Response
```

## Modules

### `src/server.js`
Entry point. Creates the HTTP server, wires middleware and router,
and starts listening on the configured port.

### `src/middleware.js`
Cross-cutting concerns:
- `requestLogger` - logs method, URL, status code, and duration
- `errorHandler` - returns consistent 500 responses

### `src/routes.js`
Route table mapping `METHOD /path` to handler functions.
Handlers receive `(req, res, query)` and use `sendJson` for responses.

### `src/utils.js`
Shared helpers:
- `parseQuery` - parses URL query strings into objects
- `sendJson` - writes JSON responses with correct headers
- `notFound` - standard 404 response

### `src/config.js`
Centralized configuration loaded from environment variables with
sensible defaults.

## Request Lifecycle
1. Request arrives at `server.js`
2. `requestLogger` starts timing and logs on finish
3. `router` matches method + path to a handler
4. Handler parses query and sends JSON response
5. Unmatched routes fall through to `errorHandler` (404/500)

## Decisions
- **No framework** - plain `node:http` keeps dependencies at zero
- **CommonJS** - matches Node.js defaults, no build step needed
- **Env-based config** - twelve-factor style, easy to deploy anywhere
