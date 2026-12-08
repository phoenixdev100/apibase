# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- GitHub community health files (CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, SUPPORT)
- Issue and pull request templates under `.github/`
- Expanded documentation suite (guides, ADRs, FAQ, troubleshooting)
- GitHub Actions CI workflow
- Docker support

## [0.1.0] - 2026-10-18

### Added
- Initial project setup with README
- `.gitignore` for common build artifacts
- Project roadmap documentation
- `package.json` with start and test scripts
- HTTP server with routing (`src/server.js`, `src/routes.js`)
- Utility helpers (query parsing, JSON responses) (`src/utils.js`)
- Middleware for request logging and error handling (`src/middleware.js`)
- Configuration module (`src/config.js`)
- API documentation (`docs/api.md`)
- Unit tests for utilities (`tests/utils.test.js`)
- Deployment and setup guides

### Changed
- README updated with project structure and scripts overview

[Unreleased]: https://github.com/phoenixdev100/apibase/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/phoenixdev100/apibase/releases/tag/v0.1.0
