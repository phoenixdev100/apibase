const http = require("http");
const { router } = require("./routes");
const { requestLogger, errorHandler } = require("./middleware");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  requestLogger(req, res, () => {
    router(req, res, () => errorHandler(req, res));
  });
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = server;
