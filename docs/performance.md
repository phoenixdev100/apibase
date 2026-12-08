# Performance Guide

Performance considerations for apibase — a zero-dependency Node.js HTTP server.

## Current Performance Profile

With `node:http` and no middleware overhead, the server handles:

- **~15,000–30,000 req/sec** for simple JSON responses on modern hardware
- **< 5ms** latency for in-memory handlers
- **Minimal memory** — no framework overhead (~30-40MB baseline)

## Built-in Optimizations

| Technique | Where | Benefit |
|-----------|-------|---------|
| Zero dependencies | Entire project | No module resolution overhead |
| Synchronous routing | `src/routes.js` | O(1) lookup via object keys |
| No body parsing | Handlers only read what's needed | No wasted I/O |
| Keep-alive | `node:http` default | Connection reuse |

## Benchmarking

### Quick load test with `autocannon`

```bash
npm install -g autocannon
autocannon -c 100 -d 10 http://localhost:3000/health
```

### With `wrk` (Linux/macOS)

```bash
wrk -t4 -c100 -d10s http://localhost:3000/health
```

### Node.js built-in

```bash
node -e "
const http = require('http');
const start = Date.now();
let done = 0;
function fire() {
  http.get('http://localhost:3000/health', res => {
    res.resume();
    if (++done < 10000) fire();
    else console.log('10k requests in', Date.now()-start, 'ms');
  });
}
for (let i = 0; i < 100; i++) fire();
"
```

## Optimization Tips

### 1. Keep handlers synchronous when possible

```js
// ✅ Fast — no async overhead
"GET /health": (req, res) => {
  sendJson(res, 200, { status: "ok" });
}

// ⚠️ Slower — async adds microtask overhead
"GET /health": async (req, res) => {
  sendJson(res, 200, { status: "ok" });
}
```

### 2. Cache expensive computations

```js
const cachedConfig = loadConfig();  // Load once at startup
```

### 3. Avoid unnecessary JSON.stringify

`sendJson` already stringifies once — don't pre-stringify data.

### 4. Use streams for large responses

For payloads > 100KB, pipe streams instead of buffering:

```js
res.writeHead(200, { "Content-Type": "application/octet-stream" });
fs.createReadStream("large-file.bin").pipe(res);
```

### 5. Profile before optimizing

```bash
node --prof src/server.js   # Generate V8 profile
node --prof-process isolate-*.log > profile.txt
```

## Scaling

| Scale | Approach |
|-------|----------|
| Vertical | Larger instance — Node handles it well |
| Horizontal | Multiple processes behind nginx/HAProxy |
| Serverless | Wrap handler for AWS Lambda / Vercel |

## Memory Management

- Server baseline: ~35MB
- Each connection: ~20KB overhead
- Watch for leaks with `process.memoryUsage()` in logs
- `--max-old-space-size` flag for heap limits if needed

## When Performance Matters

If you need > 50k req/sec sustained:

1. Profile first — don't guess
2. Consider clustering: `node:cluster` or PM2
3. Add caching layer (Redis) for expensive operations
4. Evaluate if a framework (Fastify) would actually help — it won't for I/O-bound work
