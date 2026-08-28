const { sendJson } = require("./utils");

function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} ${res.statusCode} ${duration}ms`);
  });
  next();
}

function errorHandler(req, res) {
  sendJson(res, 500, { error: "Internal server error" });
}

module.exports = { requestLogger, errorHandler };
