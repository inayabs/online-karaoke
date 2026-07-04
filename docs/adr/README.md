# Architecture Decision Records

## Purpose

Architecture Decision Records (ADRs) capture important technical decisions that affect the product, codebase, or team workflow. Use them to record what was decided, why it was chosen, and what tradeoffs were accepted. ADRs help keep future changes grounded in earlier decisions instead of relying on memory.

## File Naming Convention

- Store ADRs in `docs/adr/`.
- Name files with a zero-padded sequence and a short title: `0001-short-title.md`.
- Keep the title lowercase and hyphenated.
- Use the next available number when adding a new ADR.

## Status Values

Use one of these status values at the top of each ADR:
- `proposed`
- `accepted`
- `deprecated`
- `superseded`
- `rejected`

## Template for New ADRs

```md
# ADR 0001: Short Title

## Status
proposed

## Context
Describe the problem or decision context.

## Decision
State the choice being made.

## Consequences
List the tradeoffs, benefits, and limitations.

## Alternatives Considered
Summarize other options that were evaluated.
```

## Best Practices

- Write one decision per ADR.
- Keep the scope narrow and specific.
- Explain the problem before explaining the solution.
- Capture the tradeoffs, not just the outcome.
- Update status when a decision changes, and note why it changed.
- Link related ADRs when one decision depends on another.
- Keep ADRs concise and readable for future maintainers.
