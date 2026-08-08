# Local Setup Guide

## Requirements
- Node.js >= 18.x ([download](https://nodejs.org/))
- Git

## Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/phoenixdev100/temp-repo.git
   cd temp-repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if you want to change defaults (optional).

4. **Run the tests**
   ```bash
   npm test
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Verify**
   Open http://localhost:3000 — you should see a JSON welcome message.
   Health check: http://localhost:3000/health

## Troubleshooting

- **Port already in use** — set `PORT=3001` in `.env`
- **`npm` not recognized** — reinstall Node.js and restart your terminal
