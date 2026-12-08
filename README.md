# apibase

![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18-green)
![Deps](https://img.shields.io/badge/dependencies-zero-brightgreen)

A lightweight, zero-dependency Node.js web application with a complete
documentation suite. Built to demonstrate clean architecture - routing,
middleware, configuration, and testing - using only the Node.js standard
library.

## Features

- 🚀 Zero runtime dependencies - only `node:http` and friends
- 🧭 Clean separation: `server` → `middleware` → `router` → `handlers`
- ⚙️ Environment-based configuration with sane defaults
- 🧪 Built-in test suite using `node:test`
- 📚 Comprehensive docs - guides, ADRs, API reference, and a full
  [Markdown syntax showcase](docs/markdown-syntax.md)

## Quick Start

```bash
# Clone
git clone https://github.com/phoenixdev100/apibase.git
cd apibase

# Install & configure
npm install
cp .env.example .env

# Run
npm start
```

Server starts on http://localhost:3000 - try `GET /health`.

Full guide: [docs/getting-started.md](docs/getting-started.md)

## API Endpoints

| Method | Path      | Description              |
|--------|-----------|--------------------------|
| `GET`  | `/`       | Welcome message          |
| `GET`  | `/health` | Health check             |
| `GET`  | `/items`  | List items (`?limit=n`)  |

See [docs/api.md](docs/api.md) for details.

## Project Structure

```
apibase/
├── .github/
│   ├── DISCUSSION_TEMPLATE/    # Ideas, Q&A, show-and-tell
│   ├── ISSUE_TEMPLATE/         # Bug, feature & question templates
│   ├── workflows/              # CI + CodeQL (GitHub Actions)
│   ├── CODEOWNERS              # Auto-review assignment
│   ├── FUNDING.yml             # Sponsor/donation links
│   ├── dependabot.yml          # Dependency update automation
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── adr/                    # Architecture Decision Records
│   ├── README.md               # Docs index
│   ├── anti-patterns.md        # Common mistakes to avoid
│   ├── api.md                  # API reference
│   ├── architecture.md         # System design
│   ├── changelog.md            # Release history
│   ├── coding-standards.md     # Style guide
│   ├── configuration.md        # Env var reference
│   ├── debugging.md            # Debug techniques
│   ├── deployment.md           # Deploy guide
│   ├── faq.md                  # Common questions
│   ├── getting-started.md      # 5-minute tutorial
│   ├── git-workflow.md         # Branching & commits
│   ├── glossary.md             # Terms & definitions
│   ├── ideas.md                # Brainstorm & roadmap ideas
│   ├── installation.md         # Platform-specific setup
│   ├── markdown-syntax.md      # GitHub markdown showcase
│   ├── onboarding.md           # New contributor guide
│   ├── performance.md          # Performance guide
│   ├── roadmap.md              # Project phases
│   ├── setup.md                # Local setup
│   ├── testing.md              # Test guide
│   ├── troubleshooting.md      # Common issues
│   ├── UPGRADING.md            # Migration guide
│   └── usage.md                # Day-to-day usage
├── src/
│   ├── server.js               # HTTP server entry point
│   ├── config.js               # Environment configuration
│   ├── routes.js               # Route handlers
│   ├── middleware.js           # Request logging & errors
│   └── utils.js                # Helpers (query, JSON)
├── tests/
│   └── utils.test.js           # Unit tests
├── .dockerignore
├── .editorconfig
├── .env.example
├── .gitignore
├── .nvmrc
├── BACKERS.md
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── CONTRIBUTORS.md
├── CITATION.md
├── Dockerfile
├── GOVERNANCE.md
├── LICENSE
├── MAINTAINERS.md
├── package.json
├── README.md
├── SECURITY.md
├── SUPPORT.md
└── TODO.md
```

## Scripts

| Command       | Description                    |
|---------------|--------------------------------|
| `npm start`   | Start the development server   |
| `npm test`    | Run the test suite             |

## Documentation

Everything lives in [`docs/`](docs/):

| Doc | What it covers |
|-----|----------------|
| [getting-started](docs/getting-started.md) | 5-minute quickstart |
| [installation](docs/installation.md) | Setup on any platform |
| [usage](docs/usage.md) | Day-to-day usage |
| [api](docs/api.md) | Endpoint reference |
| [architecture](docs/architecture.md) | How it fits together |
| [configuration](docs/configuration.md) | All env variables |
| [testing](docs/testing.md) | Writing & running tests |
| [debugging](docs/debugging.md) | Debug techniques & tools |
| [performance](docs/performance.md) | Performance guide |
| [git-workflow](docs/git-workflow.md) | Branches & commits |
| [coding-standards](docs/coding-standards.md) | Style guide |
| [anti-patterns](docs/anti-patterns.md) | Mistakes to avoid |
| [onboarding](docs/onboarding.md) | New contributor guide |
| [UPGRADING](docs/UPGRADING.md) | Migration guide |
| [adr/](docs/adr/) | Why decisions were made |
| [troubleshooting](docs/troubleshooting.md) | Fix common issues |
| [faq](docs/faq.md) | Quick answers |
| [markdown-syntax](docs/markdown-syntax.md) | All GitHub markdown features |
| [docs index](docs/README.md) | Full documentation map |

## Contributing

Contributions welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) -
fork, branch, test, and open a PR with the template.

- 🐛 Found a bug? [Open an issue](../../issues/new?template=bug_report.md)
- 💡 Have an idea? [Request a feature](../../issues/new?template=feature_request.md)
- ❓ Question? [Discussions](../../discussions) or [SUPPORT.md](SUPPORT.md)

## Security

Please report vulnerabilities privately - see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 [Deepak](https://github.com/phoenixdev100)
