# Deployment Guide

## Prerequisites
- Node.js >= 18
- Git

## Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Run tests**
   ```bash
   npm test
   ```

4. **Start the server**
   ```bash
   npm start
   ```

## Environment Variables

| Variable | Description           | Default |
|----------|-----------------------|---------|
| `PORT`   | Server port           | `3000`  |
| `NODE_ENV` | Environment mode    | `development` |

## Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Configure reverse proxy (nginx)
- [ ] Enable HTTPS
- [ ] Set up process manager (pm2)
