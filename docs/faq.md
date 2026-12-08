# Frequently Asked Questions

## General

### What is this project?

A lightweight Node.js web application built with zero external dependencies.
It demonstrates clean architecture patterns - middleware, routing, and
configuration management - using only the standard library.

### Why no frameworks like Express?

Intentional choice - see [ADR-0001](adr/0001-use-plain-node-http.md). Using
`node:http` directly keeps the dependency surface at zero and makes the
internals easy to understand.

### What Node.js version do I need?

Node.js >= 18.0.0. The project uses `node:test` for testing, which requires
Node 18+.

## Setup & Installation

### Do I need to run `npm install`?

Yes, even with zero dependencies it ensures your environment is correct and
future-proofs the project for when dependencies are added.

### Where do I put my secrets?

Create a `.env` file in the project root (it's gitignored). Copy
`.env.example` as a starting point - never commit real secrets.

### The server won't start - what now?

1. Check the port isn't already in use: `netstat -ano | findstr :3000`
2. Try a different port: `PORT=3001 npm start`
3. See [troubleshooting.md](troubleshooting.md) for more

## API

### How do I add a new endpoint?

1. Add a handler in `src/routes.js` using the `METHOD /path` key pattern
2. Use `sendJson` from `src/utils.js` for the response
3. Document it in `docs/api.md`
4. Add a test in `tests/`

### Why do I get a 500 on unknown routes?

Unknown routes fall through to `errorHandler` in `src/middleware.js`. If a
handler throws unexpectedly, it also lands there - check server logs for the
request line.

## Development

### How do I run tests?

```bash
npm test
```

This runs all files in `tests/` using Node's built-in test runner.

### How do I contribute?

See [CONTRIBUTING.md](../CONTRIBUTING.md) - the short version: fork, branch,
test, PR with the template filled in.

### Where should I ask questions?

[GitHub Discussions](../../discussions) for general questions, or open an
issue with the question template. Check [docs/](.) first!
