# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 0.1.x   | :white_check_mark: |
| < 0.1   | :x:                |

Only the latest minor version receives security updates.

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public issues,
pull requests, or discussions.**

Instead, report them privately via:

- **Email**: deepakkumar312005@gmail.com with subject `[SECURITY]`
- Or via GitHub's private vulnerability reporting:
  [Security → Advisories → Report a vulnerability](../../security/advisories/new)

Please include:

- A description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested mitigation (if any)

## What to Expect

- **Acknowledgement** within 48 hours
- **Status update** within 7 days
- If confirmed, a fix will be prepared and released as soon as possible
- Credit will be given to the reporter (unless anonymity is preferred)

## Scope

This policy applies to:

- The HTTP server and routing logic
- Configuration handling
- Dependencies and build tooling

Out of scope:

- Issues in third-party dependencies — report those upstream
- Denial-of-service against your own instance
- Social engineering or physical attacks

## Security Best Practices for Users

- Never commit real secrets — use `.env` (gitignored) and `.env.example` as a template
- Rotate any credentials that may have been exposed
- Keep dependencies updated: `npm audit` and `npm update`
