# ADR 0002: Use CommonJS Modules

- **Status:** Accepted
- **Date:** 2026-08-22
- **Deciders:** Deepak

## Context

Node.js supports two module systems:

- **CommonJS** — `require()` / `module.exports`, synchronous, Node's original
- **ES Modules** — `import`/`export`, modern standard, works in browsers too

The project is a server-side Node.js app with no browser bundle, no build
step, and a target of Node >= 18 (which supports both).

## Decision

Use **CommonJS** (`require`/`module.exports`).

## Consequences

### Positive

- **No build step** — files run directly with `node`, nothing to transpile
- **Synchronous requires** — simpler mental model for beginners
- **Universal Node support** — works on every Node version, no `.mjs`
  extension juggling or `"type": "module"` flag
- **Consistency** — all existing code and tests already use CJS

### Negative

- **Not the modern standard** — ESM is where the ecosystem is heading
- **No top-level await** in modules (only inside async functions)
- **Static analysis** — bundlers and tree-shakers prefer ESM's static imports
- **Future migration cost** — if we adopt ESM later, every file needs changes

### Neutral

- Mixed codebases (CJS + ESM) cause confusion — we're consistent, which is
  what matters

## Alternatives Considered

- **ESM**: technically superior long-term, but adds `.js`-vs-`.mjs` friction
  and `"type": "module"` config complexity for zero current benefit
- **Dual package**: supports both — overkill for an application (only
  libraries need this)

## When to Revisit

Migrate to ESM if/when:

- A dependency requires it
- We add a bundler/frontend that needs ESM
- Node.js drops CommonJS support (unlikely soon)

## References

- [Node.js Modules docs](https://nodejs.org/api/modules.html)
- `package.json` — no `"type"` field = CommonJS by default
