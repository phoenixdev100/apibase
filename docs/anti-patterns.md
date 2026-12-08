# Anti-Patterns

Common mistakes to avoid in this codebase — and why they're bad.

## Code Anti-Patterns

### ❌ Deeply nested callbacks

```js
// Bad — hard to read, error-prone
function handler(req, res) {
  if (req.method === "GET") {
    if (req.url === "/items") {
      if (query.valid) {
        // ... 5 levels deep
      }
    }
  }
}
```

```js
// Good — early returns, flat structure
function handler(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
  if (!query.valid) return sendJson(res, 400, { error: "Invalid query" });
  // ... actual logic at top level
}
```

### ❌ God functions

```js
// Bad — does everything, 200 lines
function handleRequest(req, res) {
  // parse query
  // validate input
  // query database
  // format response
  // log metrics
  // handle errors
}
```

```js
// Good — each function has one job
function parseQuery(url) { ... }
function validateInput(query) { ... }
function queryDatabase(params) { ... }
function formatResponse(data) { ... }
```

### ❌ Magic strings/numbers

```js
// Bad
if (status === 404) { ... }
if (req.headers["x-api-key"] === "abc123") { ... }
```

```js
// Good
const HTTP_NOT_FOUND = 404;
const API_KEY_HEADER = "x-api-key";
const config = require("./config");
```

### ❌ Synchronous file I/O in request handlers

```js
// Bad — blocks the event loop
const data = fs.readFileSync("large-file.json");
```

```js
// Good — async I/O
const data = await fs.promises.readFile("large-file.json");
```

## Process Anti-Patterns

### ❌ Committing secrets

```bash
# Bad — secrets in git history forever
git add .env
```

```bash
# Good — .env is gitignored, .env.example has no real values
cp .env.example .env
```

### ❌ Force-pushing to main

```bash
# Bad — destroys shared history
git push --force origin main
```

```bash
# Good — use feature branches, merge via PR
git checkout -b fix/my-fix
```

### ❌ "It works on my machine"

- Always test with `.env` from `.env.example` on a clean clone
- Document any manual setup steps
- CI runs `npm test` — if it passes there, it should pass anywhere

## Git Anti-Patterns

### ❌ Giant commits

```
# Bad — 500 lines changed, mixed concerns
"Update everything"
```

```
# Good — small, focused commits
"fix(routes): handle empty query params"
"docs(api): add error response examples"
```

### ❌ Vague commit messages

```
# Bad
"fix"
"updates"
"stuff"
```

```
# Good
"fix(utils): prevent crash on malformed query strings"
```

## Documentation Anti-Patterns

### ❌ Docs that lie

If you change code, update docs in the same PR. Stale docs are worse than
no docs — they actively mislead.

### ❌ Walls of text

Use headers, tables, code blocks, and lists. Nobody reads a 500-word paragraph.

### ❌ Missing examples

Every feature doc should have at least one working example. Abstract
descriptions without examples are useless.

## Testing Anti-Patterns

### ❌ Testing implementation details

```js
// Bad — tests internal structure, breaks on refactor
test("has 3 functions", () => {
  assert.strictEqual(Object.keys(module).length, 3);
});
```

```js
// Good — tests behavior
test("parseQuery returns limit param", () => {
  assert.strictEqual(parseQuery("/items?limit=5").limit, "5");
});
```

### ❌ No edge case tests

Always test: empty input, null/undefined, boundary values, malformed data.
Happy path only = bugs in production.

## Quick Checklist

Before submitting any change:

- [ ] Functions are small and single-purpose
- [ ] No magic numbers or strings
- [ ] No secrets committed
- [ ] Tests cover edge cases
- [ ] Docs updated if behavior changed
- [ ] Commit message follows conventions
- [ ] PR template filled out completely
