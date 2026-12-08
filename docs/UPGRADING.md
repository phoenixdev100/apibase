# Upgrading Guide

How to upgrade apibase between versions.

## Versioning

This project follows [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0) — breaking changes, migration may be required
- **MINOR** (0.2.0) — backwards-compatible features
- **PATCH** (0.1.1) — bug fixes only

## Upgrading

### Patch / Minor (0.x.y → 0.x.z)

No breaking changes — upgrade freely:

```bash
git pull origin main
npm install
```

Check [CHANGELOG.md](../CHANGELOG.md) for what changed.

### Major (0.x → 1.0 or higher)

Breaking changes possible — follow these steps:

1. **Read the changelog** — breaking changes are marked clearly
2. **Check migration notes** below for your version
3. **Update dependencies** — `npm install` may pull new requirements
4. **Update `.env`** — new required variables will be documented
5. **Run tests** — `npm test` to verify nothing broke
6. **Test manually** — hit your key endpoints before deploying

## Migration Notes

### v0.1.0 → v0.2.0 (Planned)

- Request body parsing will be added — `POST`/`PUT` handlers will need
  `parseBody` middleware
- API responses may gain a `meta` field (pagination info) — update clients
  that parse responses strictly

### v0.x → v1.0.0 (Future)

- API will be versioned under `/v1/` prefix
- Authentication may be introduced — new env vars required

## Rollback

If an upgrade breaks something:

```bash
# See available versions
git tag

# Roll back to a specific tag
git checkout v0.1.0
```

## Reporting Upgrade Issues

Found a problem during upgrade? Open an issue with:

- Your old and new versions
- The error message or unexpected behavior
- Steps to reproduce
