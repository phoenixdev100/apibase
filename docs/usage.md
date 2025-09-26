# Usage Guide

How to use this application day-to-day.

## Starting the Server

```bash
npm start
```

The server listens on `PORT` (default `3000`) and logs each request:

```
GET /health 200 3ms
GET /items?limit=5 200 5ms
```

## Making Requests

### Welcome message

```bash
curl http://localhost:3000/
```

```json
{ "message": "Welcome to apibase API" }
```

### Health check

```bash
curl http://localhost:3000/health
```

```json
{ "status": "ok" }
```

### List items

```bash
curl "http://localhost:3000/items?limit=10"
```

```json
{ "items": [], "limit": 10 }
```

## Configuration

All configuration is via environment variables — see
[configuration.md](configuration.md) for the full reference.

Quick example:

```bash
# Linux/macOS
PORT=8080 NODE_ENV=production npm start

# Windows PowerShell
$env:PORT="8080"; npm start
```

## Running Tests

```bash
npm test
```

Watch mode isn't built in — re-run after changes.

## Project Layout for Users

If you're just running the app, the only files that matter are:

```
package.json   → scripts (start, test)
.env           → your local config (create from .env.example)
src/           → the application code
tests/         → test suite
```

Everything else is documentation.

## Common Tasks

| Task                    | Command / Location              |
|-------------------------|----------------------------------|
| Start dev server        | `npm start`                      |
| Run tests               | `npm test`                       |
| Change port             | Set `PORT` in `.env`             |
| Add an endpoint         | `src/routes.js`                  |
| Add a utility           | `src/utils.js`                   |
| Add middleware          | `src/middleware.js`              |
| Check API behavior      | `docs/api.md`                    |

## Stopping the Server

`Ctrl+C` in the terminal running `npm start`.
