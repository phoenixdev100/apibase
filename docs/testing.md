# Testing Guide

## Running Tests

```bash
npm test
```

This executes `node --test tests/` — Node.js built-in test runner, no
framework needed.

## Test Structure

```
tests/
└── utils.test.js    # Tests for src/utils.js
```

Convention: mirror `src/` structure — `src/foo.js` → `tests/foo.test.js`.

## Writing a Test

```js
const { test } = require("node:test");
const assert = require("node:assert");
const { myFunction } = require("../src/module");

test("describes what is being tested", () => {
  const result = myFunction(input);
  assert.strictEqual(result, expected);
});
```

### Available assertions

| Assertion                        | Checks                        |
|----------------------------------|-------------------------------|
| `assert.strictEqual(a, b)`       | Same value and type (`===`)   |
| `assert.deepStrictEqual(a, b)`   | Deep equality                 |
| `assert.ok(value)`               | Truthy                        |
| `assert.throws(fn)`              | Function throws               |
| `assert.rejects(promise)`        | Promise rejects               |

### Async tests

```js
test("async operation", async () => {
  const result = await fetchSomething();
  assert.ok(result);
});
```

## What to Test

| Module            | Priority areas                          |
|-------------------|-----------------------------------------|
| `utils.js`        | `parseQuery` edge cases, `sendJson`     |
| `routes.js`       | Each route returns correct status/body  |
| `middleware.js`   | Logger output, error handler response   |
| `server.js`       | Integration — start on random port      |
| `config.js`       | Env var parsing, defaults               |

## Mocking HTTP Responses

For handler tests, create a fake `res` object:

```js
function createMockRes() {
  return {
    statusCode: null,
    body: null,
    writeHead(code) { this.statusCode = code; },
    end(data) { this.body = data; },
  };
}
```

## Coverage

Node's built-in runner supports coverage (Node 20+):

```bash
node --test --experimental-test-coverage tests/
```

## CI

Tests run on every push via GitHub Actions (see `.github/workflows/`).
Keep them fast (< 5s total) and deterministic — no network calls, no fixed
ports.
