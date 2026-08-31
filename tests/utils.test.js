const { test } = require("node:test");
const assert = require("node:assert");
const { parseQuery, sendJson } = require("../src/utils");

test("parseQuery extracts query params", () => {
  const query = parseQuery("/items?limit=10&sort=asc");
  assert.strictEqual(query.limit, "10");
  assert.strictEqual(query.sort, "asc");
});

test("parseQuery returns empty object without query string", () => {
  assert.deepStrictEqual(parseQuery("/health"), {});
});

test("sendJson writes JSON response", () => {
  const chunks = [];
  const res = {
    writeHead: (code, headers) => {
      res.statusCode = code;
      res.headers = headers;
    },
    end: (body) => chunks.push(body),
  };

  sendJson(res, 200, { ok: true });
  assert.strictEqual(res.statusCode, 200);
  assert.deepStrictEqual(JSON.parse(chunks.join("")), { ok: true });
});
