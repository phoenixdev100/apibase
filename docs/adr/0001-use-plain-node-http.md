# ADR 0001: Use Plain node:http Instead of a Framework

- **Status:** Accepted
- **Date:** 2026-08-18
- **Deciders:** Deepak

## Context

The project needs an HTTP server. Popular options:

- **Express** - mature, huge ecosystem, but adds a dependency tree (~30+ packages)
- **Fastify** - fast, schema validation built-in, moderate deps
- **Koa** - minimal middleware core, async-first
- **node:http** - built-in, zero dependencies, full control

The project's goals include: learning HTTP fundamentals, zero supply-chain
risk, and keeping the codebase small enough to read in one sitting.

## Decision

Use Node.js built-in `node:http` module directly.

We built a minimal routing layer (`src/routes.js`), middleware pipeline
(`src/middleware.js`), and JSON helpers (`src/utils.js`) - about 100 lines
total - instead of pulling in a framework.

## Consequences

### Positive

- **Zero runtime dependencies** - nothing to audit, update, or get hijacked
- **Complete understanding** - every line of request handling is ours
- **No version lock-in** - can swap to a framework later without rewrites
- **Fast startup** - no module resolution overhead

### Negative

- **Reinventing the wheel** - body parsing, cookies, file uploads must be
  hand-rolled if needed
- **No ecosystem plugins** - auth, CORS, sessions all need manual work
- **More code to maintain** - our router is simpler than Express's

### Neutral

- Team must understand HTTP deeply - mitigated by docs and tests

## Alternatives Considered

- **Express**: rejected - dependency weight outweighed benefits for this scope
- **Fastify**: good alternative if performance becomes critical
- **Koa**: viable, but its middleware model adds complexity we don't need yet

## References

- [Node.js HTTP docs](https://nodejs.org/api/http.html)
- Project structure: `src/server.js`, `src/routes.js`
