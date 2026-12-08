# Contributor Onboarding

Welcome! This guide gets you from zero to your first merged PR.

## Day 1: Setup (30 minutes)

1. **Fork** the repository on GitHub
2. **Clone** your fork:
   ```bash
   git clone https://github.com/<your-username>/apibase.git
   cd apibase
   ```
3. **Install & verify:**
   ```bash
   npm install
   npm test
   npm start   # verify http://localhost:3000/health works
   ```
4. **Read the key docs:**
   - [architecture.md](architecture.md) — how the code fits together
   - [coding-standards.md](coding-standards.md) — style rules
   - [git-workflow.md](git-workflow.md) — branching & commits

## Week 1: Find Something to Work On

Good first contributions:

| Type | Where to look | Difficulty |
|------|---------------|------------|
| Documentation fixes | Typos, unclear sections in `docs/` | Easy |
| Missing tests | `tests/` — add coverage for edge cases | Easy |
| Small features | [TODO.md](../TODO.md) low-priority items | Medium |
| Bug fixes | [Issues](../../issues) labeled `bug` or `good first issue` | Medium |

### Claiming an Issue

1. Comment on the issue: "I'd like to work on this"
2. Wait for maintainer confirmation (usually < 24h)
3. Don't start work before confirmation — avoids duplicate effort

## Your First PR

```bash
# 1. Sync with upstream
git remote add upstream https://github.com/phoenixdev100/apibase.git
git fetch upstream
git checkout -b fix/your-fix upstream/main

# 2. Make changes, test them
git add .
git commit -m "fix: describe what you fixed"

# 3. Push and open PR
git push -u origin fix/your-fix
```

Then open a PR on GitHub — the template walks you through everything.

## PR Review Process

```
You open PR → CI runs tests → Maintainer reviews →
Feedback → You update → Approved → Squash merge
```

**Expect 1-3 review rounds** — this is normal, not rejection. Every comment
is a chance to improve.

## After Your First Merge

- Your name gets added to [CONTRIBUTORS.md](../CONTRIBUTORS.md)
- You're welcome to pick up more issues
- Consistent contributors may be invited to maintain areas they know well

## Getting Help

- Stuck on setup? → [troubleshooting.md](troubleshooting.md)
- Code questions? → [discussions](../../discussions)
- Review feedback unclear? → Ask in the PR comments — we're friendly
