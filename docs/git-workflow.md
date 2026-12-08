# Git Workflow

How we manage branches, commits, and releases.

## Branching Strategy

We use a simple **trunk-based** model:

```
main ─────●──────●──────●──────●──→ (production-ready)
           \    / \    /
            feat/x  fix/y
```

| Branch      | Purpose                        | Lifetime      |
|-------------|--------------------------------|---------------|
| `main`      | Always deployable              | Permanent     |
| `feat/*`    | New features                   | Days–weeks    |
| `fix/*`     | Bug fixes                      | Hours–days    |
| `docs/*`    | Documentation changes          | Hours–days    |
| `chore/*`   | Tooling, deps, maintenance     | Hours–days    |
| `release/*` | Release preparation            | Days          |

### Rules

- `main` should always be in a working state
- Branch from `main`, PR back to `main`
- Delete branches after merge
- No direct pushes to `main` (except trivial fixes)

## Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types

| Type       | When to use                          |
|------------|--------------------------------------|
| `feat`     | A new feature                        |
| `fix`      | A bug fix                            |
| `docs`     | Documentation only                   |
| `style`    | Formatting, no code change           |
| `refactor` | Neither fixes nor adds functionality |
| `perf`     | Performance improvement              |
| `test`     | Adding/fixing tests                  |
| `chore`    | Build, deps, tooling                 |
| `ci`       | CI configuration changes             |

### Examples

```
feat(routes): add GET /version endpoint

fix(utils): handle empty query strings in parseQuery

docs(api): document error response format
test(utils): add coverage for sendJson edge cases
refactor(middleware): extract logger into own module
```

### Rules

- **Imperative mood** - "add" not "added"/"adds"
- **Lowercase** after the colon, no trailing period
- **Scope** optional but encouraged - use module name (`routes`, `utils`)
- Keep the first line under **72 characters**
- Body explains *why*, not *what* (the diff shows what)

## Pull Request Workflow

```
1. git checkout main && git pull
2. git checkout -b feat/my-feature
3. commit early, commit often (small commits)
4. git push -u origin feat/my-feature
5. Open PR → fill template → request review
6. Address feedback → squash-merge when approved
```

## Merging

| Strategy  | When                        |
|-----------|-----------------------------|
| Squash    | Default - clean history     |
| Merge     | For long-running branches   |
| Rebase    | Personal branches only      |

## Release Process

1. Update `package.json` version (semver)
2. Update `docs/changelog.md`
3. Tag: `git tag -a v0.2.0 -m "Release v0.2.0"`
4. Push tag: `git push origin v0.2.0`
5. GitHub Actions builds the release

## Semver

| Bump   | When                              |
|--------|-----------------------------------|
| PATCH  | Bug fixes, docs, chores           |
| MINOR  | Backwards-compatible features     |
| MAJOR  | Breaking changes                  |
