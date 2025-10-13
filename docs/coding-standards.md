# Coding Standards

Style guide for contributors. When in doubt, match the surrounding code.

## File & Folder Structure

```
src/
├── server.js       # Entry point only — wiring, no business logic
├── config.js       # All env config in one place
├── routes.js       # Route table + thin handlers
├── middleware.js   # Cross-cutting concerns
└── utils.js        # Pure helper functions

tests/              # Mirror src/ structure, *.test.js suffix
docs/               # All documentation
```

## Naming Conventions

| Thing              | Convention                  | Example              |
|--------------------|-----------------------------|----------------------|
| Files              | `kebab-case.js`             | `error-handler.js`   |
| Variables          | `camelCase`                 | `requestCount`       |
| Functions          | `camelCase` verbs           | `parseQuery`         |
| Constants          | `SCREAMING_SNAKE` or `camel`| `PORT`, `maxRetries` |
| Classes            | `PascalCase`                | `RequestLogger`      |
| Env vars           | `SCREAMING_SNAKE`           | `API_KEY`            |

## JavaScript Style

```js
// ✅ Good
const { sendJson } = require("./utils");

function handleItems(req, res, query) {
  const limit = parseInt(query.limit, 10) || 20;
  sendJson(res, 200, { items: getItems(limit) });
}

// ❌ Avoid
var limit = query.limit || 20;          // var, implicit coercion
function handle_items(req, res) { ... }  // snake_case
```

### Rules

- **`const` by default**, `let` when reassignment needed, never `var`
- **Arrow functions** for callbacks; `function` declarations for named top-level functions
- **Early returns** over nested if/else
- **No magic numbers** — name them (`const DEFAULT_PORT = 3000`)
- **Max ~40 lines per function** — extract helpers beyond that
- **No commented-out code** — git has history
- **Comments explain WHY**, not WHAT — the code shows what

## Error Handling

- Throw `Error` objects with descriptive messages
- Let errors bubble to the error-handling middleware — don't swallow them
- Validate input at the route boundary (in handlers), not deep in utils

```js
// ✅ Validate at the edge
const limit = parseInt(query.limit, 10);
if (Number.isNaN(limit) || limit < 0) {
  return sendJson(res, 400, { error: "limit must be a positive integer" });
}
```

## Documentation

- Every `src/` file starts with its purpose in a comment or is self-evident
- Public functions get JSDoc when behavior isn't obvious:

```js
/**
 * Parses a URL query string into a key-value object.
 * @param {string} url - Full request URL including query string
 * @returns {Object} Parsed query parameters
 */
```

## Git Conventions

- Commit messages: [Conventional Commits](git-workflow.md) — `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`
- One logical change per commit
- Branch names: `feat/`, `fix/`, `docs/`, `chore/` prefix + kebab-case

## Linting

No linter is configured yet — when one is added (ESLint recommended),
this document will be updated. Until then, code review is the gate.
