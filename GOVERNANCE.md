# Governance

How decisions get made in this project.

## Decision-Making Model

This is a **BDFL (Benevolent Dictator For Life)** model — appropriate for a
single-maintainer project.

- **[@phoenixdev100](https://github.com/phoenixdev100)** has final say on all
  technical and community decisions
- Day-to-day decisions (bug fixes, docs, small features) are made by the
  maintainer directly
- Larger changes welcome community input via issues and discussions before
  implementation

## Contribution Path

```
Issue/Discussion → Proposal → PR → Review → Merge → Release
```

1. **Propose**: open an issue or discussion describing the change
2. **Discuss**: gather feedback, refine the approach
3. **Implement**: open a PR referencing the issue
4. **Review**: maintainer reviews code, tests, and docs
5. **Merge**: squash-merge into `main`
6. **Release**: batched into the next version

## Areas of Decision

| Area | Who Decides |
|------|-------------|
| Code changes | Maintainer (with community input) |
| Architecture changes | Maintainer — see `docs/adr/` for records |
| New dependencies | Maintainer — justify in PR description |
| Breaking changes | Maintainer — requires ADR + migration guide |
| Code of Conduct enforcement | Maintainer |
| Release timing | Maintainer |

## Conflict Resolution

1. Discuss in the relevant issue/PR first
2. If unresolved, open a discussion for broader input
3. Final escalation: maintainer decides, documented in an ADR if significant

## Changes to Governance

This document can be amended by the maintainer. Significant governance
changes should be proposed via discussion first.
