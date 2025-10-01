# Getting Started

Up and running in under 5 minutes.

## What You'll Build

By the end of this guide you'll have a running HTTP server with:

- A welcome endpoint (`GET /`)
- A health check (`GET /health`)
- Request logging
- JSON error responses

## Step 1: Clone

```bash
git clone https://github.com/phoenixdev100/apibase.git
cd apibase
```

## Step 2: Install & Configure

```bash
npm install
cp .env.example .env   # Windows: Copy-Item .env.example .env
```

## Step 3: Run

```bash
npm start
```

You should see:

```
Server running on http://localhost:3000
```

## Step 4: Try It

Open another terminal:

```bash
curl http://localhost:3000/health
# {"status":"ok"}
```

Or open http://localhost:3000 in your browser.

## Step 5: Make a Change

Let's add a tiny change so you can see the workflow:

1. Open `src/routes.js`
2. Find the `"GET /"` handler and change the message
3. Save — no restart tooling, so stop (`Ctrl+C`) and `npm start` again
4. `curl http://localhost:3000/` shows your new message

## Step 6: Run the Tests

```bash
npm test
```

## Next Steps

- Read [architecture.md](architecture.md) to understand how it fits together
- Check [api.md](api.md) to add your own endpoints
- See [roadmap.md](roadmap.md) for what's planned
- Browse [adr/](adr/) for the reasoning behind design decisions

## Need Help?

- [FAQ](faq.md) — quick answers
- [Troubleshooting](troubleshooting.md) — when things break
- [SUPPORT.md](../SUPPORT.md) — where to ask
