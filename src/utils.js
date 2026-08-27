function parseQuery(url) {
  const query = {};
  const queryString = url.split("?")[1];
  if (!queryString) return query;

  for (const pair of queryString.split("&")) {
    const [key, value] = pair.split("=");
    query[decodeURIComponent(key)] = decodeURIComponent(value || "");
  }
  return query;
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function notFound(res) {
  sendJson(res, 404, { error: "Not found" });
}

module.exports = { parseQuery, sendJson, notFound };
