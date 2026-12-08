# Installation Guide

Complete installation instructions for all supported platforms.

## Prerequisites

| Requirement | Version | Check command |
|-------------|---------|---------------|
| Node.js     | >= 18   | `node -v`     |
| npm         | >= 9    | `npm -v`      |
| Git         | any     | `git --version` |

### Installing Node.js

**Windows:**
Download the LTS installer from [nodejs.org](https://nodejs.org/) or use a
version manager:

```powershell
winget install OpenJS.NodeJS.LTS
```

**macOS:**

```bash
brew install node
```

**Linux (Ubuntu/Debian):**

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Installation Steps

### 1. Clone the repository

```bash
git clone https://github.com/phoenixdev100/apibase.git
cd apibase
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
# Linux/macOS
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Edit `.env` and adjust values if needed (all have working defaults).

### 4. Verify installation

```bash
npm test
```

All tests should pass.

### 5. Start the application

```bash
npm start
```

Expected output:

```
Server running on http://localhost:3000
```

### 6. Verify it's working

```bash
curl http://localhost:3000/health
```

Should return `{"status":"ok"}`.

## Installing from Source (Development)

For contributors who want the latest unreleased changes:

```bash
git clone https://github.com/phoenixdev100/apibase.git
cd apibase
git checkout main
npm install
```

## Uninstalling

```bash
# Remove the directory
rm -rf apibase    # Linux/macOS
Remove-Item -Recurse apibase   # Windows PowerShell
```

That's it - there are no global installs or system-level changes.
