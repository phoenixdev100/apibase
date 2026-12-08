# Debugging Guide

How to debug apibase effectively.

## Quick Debugging Setup

### 1. Enable verbose logging

```bash
LOG_LEVEL=debug npm start
```

### 2. Use Node.js inspector

```bash
node --inspect src/server.js
```

Then open `chrome://inspect` in Chrome → "Open dedicated DevTools".

### 3. VS Code debugging

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Server",
      "program": "${workspaceFolder}/src/server.js",
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

Press F5 to start debugging with breakpoints.

## Common Debugging Scenarios

### Server won't start

```bash
# Check what's on the port
netstat -ano | findstr :3000    # Windows
lsof -i :3000                    # macOS/Linux

# Try a different port
PORT=3001 node src/server.js
```

### Requests return wrong status code

1. Check route matching in `src/routes.js` — key is `METHOD /path`
2. Verify the path exactly — `/health` ≠ `/health/`
3. Check middleware order — error handler is the fallback

### JSON response is malformed

- Ensure `sendJson` is used (sets Content-Type automatically)
- Don't call `res.end()` after `sendJson` — it ends the response
- Check for circular references in data being sent

### Tests fail intermittently

- Tests should be deterministic — no random data, no timing assumptions
- Mock `Date.now()` if testing time-sensitive code
- Check for shared state between tests — each should be independent

## Logging for Debugging

Add temporary logging in handlers:

```js
"GET /items": (req, res, query) => {
  console.log("[DEBUG] /items query:", query);
  const result = processItems(query);
  console.log("[DEBUG] result:", result);
  sendJson(res, 200, result);
}
```

Or use structured logging:

```js
console.log(JSON.stringify({
  level: "debug",
  route: req.url,
  method: req.method,
  timestamp: new Date().toISOString()
}));
```

## Node.js Debugging Flags

| Flag | Purpose |
|------|---------|
| `--inspect` | Enable Chrome DevTools debugging |
| `--trace-warnings` | Show all warnings with stack traces |
| `--unhandled-rejections=strict` | Crash on unhandled promise rejections |
| `--prof` | V8 CPU profiler |
| `--heap-prof` | Heap profiler |

## Reading Stack Traces

```
Error: Cannot read property 'foo' of undefined
    at handleItems (C:\project\src\routes.js:15:20)
    at router (C:\project\src\routes.js:30:5)
    at Server.<anonymous> (C:\project\src\server.js:8:5)
```

Read bottom-up: `server.js:8` called `router` → `routes.js:30` called
`handleItems` → `routes.js:15` threw. The error is in `handleItems`.

## When All Else Fails

1. **Minimal reproduction** — strip code until it works, then add back
2. **Check git log** — `git log -p src/routes.js` to see recent changes
3. **Ask for help** — [discussions](../../discussions) or [issues](../../issues)
   with your error output and reproduction steps
