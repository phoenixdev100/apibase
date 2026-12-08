const { parseQuery, sendJson, notFound } = require("./utils");

const routes = new Map([
  ["GET /", (req, res) => {
    sendJson(res, 200, { message: "Welcome to apibase API" });
  }],

  ["GET /health", (req, res) => {
    sendJson(res, 200, { status: "ok" });
  }],

  ["GET /items", (req, res, query) => {
    const limit = parseInt(query.limit, 10) || 20;
    sendJson(res, 200, { items: [], limit });
  }],
]);

function router(req, res, fallback) {
  const url = req.url.split("?")[0];
  const key = `${req.method} ${url}`;
  const handler = routes.get(key);

  if (handler) {
    handler(req, res, parseQuery(req.url));
  } else {
    fallback();
  }
}

module.exports = { router };
