# Architecture Decision Records

ADRs capture **why** significant technical decisions were made - the context,
the options considered, and the consequences. Code shows *what*; ADRs show
*why*.

## Format

Each ADR follows this structure:

```markdown
# ADR NNNN: Title

- Status: Proposed | Accepted | Deprecated | Superseded
- Date: YYYY-MM-DD
- Deciders: names

## Context       - the situation forcing a decision
## Decision      - what we chose
## Consequences  - positive, negative, neutral outcomes
## Alternatives  - what else was considered
```

## Index

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](0001-use-plain-node-http.md) | Use Plain node:http Instead of a Framework | Accepted | 2026-08-18 |
| [0002](0002-commonjs-modules.md) | Use CommonJS Modules | Accepted | 2026-08-22 |
| [0003](0003-environment-configuration.md) | Environment-Based Configuration | Accepted | 2026-08-06 |

## When to Write an ADR

Write one when a decision is:

- **Hard to reverse** - changing it later is expensive
- **Surprising** - a future reader will wonder "why did they do it this way?"
- **Debated** - reasonable people could disagree

Don't write one for routine choices (which linter, tab vs spaces).

## Status Meanings

| Status       | Meaning                                  |
|--------------|------------------------------------------|
| **Proposed** | Under discussion                         |
| **Accepted** | Decided and in effect                    |
| **Deprecated** | No longer relevant but kept for history |
| **Superseded** | Replaced by a newer ADR (link it)       |

## Adding a New ADR

1. Copy the template above
2. Name it `NNNN-short-title.md` (next sequential number)
3. Fill in all sections honestly - including the negatives
4. Add it to the index table above
5. Reference it in code comments where relevant: `// See ADR-0001`
