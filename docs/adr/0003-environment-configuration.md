# ADR 0003: Environment-Based Configuration

- **Status:** Accepted
- **Date:** 2026-08-06
- **Deciders:** Deepak

## Context

Applications need configuration that differs between environments:
development laptops, staging servers, production deployments. Options:

- **Config files** (`config.json`, `config.yaml`) - versioned, but secrets
  end up in git or need separate unversioned files
- **Environment variables** - twelve-factor standard, works everywhere,
  never committed
- **Hybrid** - config files for non-secrets + env vars for secrets

This project is deployed to varied environments (local, cloud, containers)
where env vars are the universal interface.

## Decision

Use **environment variables** as the sole configuration mechanism,
centralized in `src/config.js` with sane defaults.

`.env.example` documents available variables; `.env` (gitignored) holds
local overrides.

## Consequences

### Positive

- **Twelve-factor compliant** - same code, different env = different behavior
- **No secrets in git** - `.env` is gitignored, `.env.example` has no values
- **Container/cloud native** - every platform supports env vars
- **Single source of truth** - `src/config.js` is the only place config is read

### Negative

- **Env var sprawl** - many vars become hard to track (mitigated by docs)
- **No validation** - typos in var names silently fall back to defaults
  (partially mitigated by `config.js` warnings)
- **Type coercion** - everything is a string; `parseInt` needed for numbers

### Neutral

- Local dev needs `.env` file support or manual exports - Node 20+'s
  `--env-file` flag covers this

## Alternatives Considered

- **`config` npm package** - adds a dependency, hierarchy of config files
  we don't need
- **`dotenv` package** - unnecessary since Node 20 supports `--env-file`
- **JSON config file** - rejected: secrets handling becomes complicated

## References

- [Twelve-Factor App - Config](https://12factor.net/config)
- `src/config.js`, `.env.example`, `docs/configuration.md`
