# Configuration Reference

All configuration is managed through environment variables, loaded in
`src/config.js`.

## Environment Variables

| Variable      | Type    | Default       | Description                        |
|---------------|---------|---------------|------------------------------------|
| `PORT`        | integer | `3000`        | Port the HTTP server listens on    |
| `NODE_ENV`    | string  | `development` | Runtime environment                |
| `LOG_LEVEL`   | string  | `info`        | Logging verbosity                  |

## Setting Variables

### Using `.env` (recommended for local dev)

```bash
cp .env.example .env
# edit .env
```

> **Note:** This project reads `process.env` directly. If you want `.env`
> file support without extra dependencies, either export vars in your shell
> or use a loader like `node --env-file=.env src/server.js` (Node 20+).

### Shell — Linux/macOS

```bash
PORT=8080 NODE_ENV=production npm start
```

### PowerShell — Windows

```powershell
$env:PORT = "8080"
$env:NODE_ENV = "production"
npm start
```

### Inline (one-off)

```bash
PORT=9090 node src/server.js
```

## NODE_ENV Values

| Value         | Behavior                                  |
|---------------|-------------------------------------------|
| `development` | Verbose logging, default port             |
| `production`  | Minimal logging, expects `PORT` to be set |
| `test`        | Used by test runners                      |

## Validation

`src/config.js` currently applies defaults when variables are missing:

```js
port: parseInt(process.env.PORT, 10) || 3000
```

> [!WARNING]
> If `PORT` is set to a non-numeric value, `parseInt` returns `NaN`, which
> falls back to `3000`. Always use numeric values.

## Adding New Configuration

1. Add the variable to `.env.example` with a comment
2. Add it to `src/config.js` with a default
3. Document it in this file's table
4. Update `docs/deployment.md` if it affects deployment
