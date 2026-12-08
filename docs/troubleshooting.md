# Troubleshooting Guide

Common issues and their fixes. Found something not listed? Open an issue.

## Server Issues

### `EADDRINUSE: address already in use :::3000`

Another process is using port 3000.

**Fix:**

```bash
# Windows - find and kill the process
netstat -ano | findstr :3000
taskkill /PID <pid> /F

# Or just use a different port
PORT=3001 npm start
```

### Server starts but requests hang

Check that your handler calls `res.end()` or uses `sendJson` - a handler
that never ends the response will hang the client.

### `Cannot find module './routes'`

You're probably running `server.js` from the wrong directory. Run it via:

```bash
npm start
```

which executes `node src/server.js` from the project root.

## Environment Issues

### `.env` changes not taking effect

Environment variables are read at server start - **restart the server**
after editing `.env`.

### `process.env.PORT` is undefined

Expected - we default to `3000` in `src/config.js`. Set `PORT` in `.env`
to override.

## Test Issues

### `npm test` finds no tests

Ensure test files are named `*.test.js` inside `tests/` and use
`node:test`:

```js
const { test } = require("node:test");
```

### Tests pass locally but fail in CI

Check for:

- Hardcoded paths (use relative paths)
- Port conflicts (don't bind to a fixed port in tests)
- Timezone-dependent assertions

## Git Issues

### Accidentally committed `.env`

```bash
# Remove from tracking (keeps the local file)
git rm --cached .env
git commit -m "Remove .env from tracking"

# Add to .gitignore if not already there
```

Then **rotate any secrets** that were committed - assume they're compromised.

### Merge conflicts in `docs/`

Documentation conflicts are common - resolve by keeping both sections
when they're additive, or merging the text manually.

## Still Stuck?

- [FAQ](faq.md) - quick answers
- [GitHub Discussions](../../discussions) - ask the community
- [Open an issue](../../issues) - bug reports welcome
