# Glossary

Project-specific terms and their meanings.

## Architecture Terms

| Term          | Definition |
|---------------|------------|
| **Middleware** | A function that processes requests/responses on the way through the pipeline — e.g., logging, error handling |
| **Router**    | The component that matches `METHOD /path` patterns to handler functions |
| **Handler**   | A function that processes a matched route and sends a response |
| **Entry point** | The file that starts the application — here, `src/server.js` |
| **Fallback**  | The handler invoked when no route matches (error handler) |

## HTTP Terms

| Term          | Definition |
|---------------|------------|
| **Endpoint**  | A URL path the server responds to, e.g. `/health` |
| **Status code** | The numeric result of a request — `200` OK, `404` not found, `500` server error |
| **Query string** | The `?key=value&...` part of a URL, parsed by `parseQuery` |
| **JSON response** | Data sent with `Content-Type: application/json` via `sendJson` |

## Development Terms

| Term          | Definition |
|---------------|------------|
| **ADR**       | Architecture Decision Record — a document capturing an important design decision and its context |
| **Env file**  | `.env` — local environment variables, never committed to git |
| **Fixture**   | Predefined test data/objects used in tests |
| **LTS**       | Long Term Support — a Node.js release line with extended maintenance |
| **Zero-dependency** | No external npm packages — only Node.js built-ins |

## Git Terms

| Term          | Definition |
|---------------|------------|
| **Commit**    | A snapshot of changes with author, date, and message |
| **Branch**    | An independent line of development |
| **Merge**     | Combining changes from one branch into another |
| **Rebase**    | Replaying commits on top of another base — rewrites history |
| **PR**        | Pull Request — proposed changes for review before merging |
