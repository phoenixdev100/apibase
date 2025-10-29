# Contributing to apibase

First off, thank you for considering contributing! This project exists to be a
well-structured, well-documented Node.js application, and contributions of all
kinds are welcome.

## Ways to Contribute

- **Report bugs** — open an issue using the bug report template
- **Suggest features** — open an issue using the feature request template
- **Improve docs** — typo fixes, clarifications, new examples
- **Write code** — bug fixes, new endpoints, performance improvements
- **Write tests** — more coverage is always appreciated

## Development Setup

1. Fork the repository and clone your fork
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
4. Run the server and tests:
   ```bash
   npm start
   npm test
   ```

## Code Style

- Use CommonJS (`require`/`module.exports`) — consistent with the codebase
- Keep functions small and single-purpose
- Prefer early returns over deep nesting
- Use `const`/`let`, never `var`
- Write clear commit messages (see Git Commit Guidelines below)

## Commit Guidelines

We follow a loose [Conventional Commits](https://www.conventionalcommits.org/)
style:

| Prefix     | Use for                        |
|------------|--------------------------------|
| `feat:`    | New features                   |
| `fix:`     | Bug fixes                      |
| `docs:`    | Documentation changes          |
| `test:`    | Adding or updating tests       |
| `refactor` | Code changes without new features |
| `chore:`   | Tooling, deps, config          |

Example: `feat: add health check endpoint`

## Pull Request Process

1. Create a topic branch from `main`
   ```bash
   git checkout -b feat/your-feature
   ```
2. Commit with clear messages and push to your fork
3. Open a PR using the pull request template
4. Fill in the template completely — it helps reviewers
5. Address review feedback politely and promptly

## Reporting Issues

- Use the issue templates — they ask for everything we need
- One issue per bug/feature (don't bundle unrelated things)
- Include steps to reproduce, expected vs actual behavior, and environment

## Code of Conduct

This project follows a [Code of Conduct](CODE_OF_CONDUCT.md).
Be kind, be constructive, assume good intent.

## Questions?

Open a [discussion](../../discussions) or reach out via the
[SUPPORT.md](SUPPORT.md) channels.
