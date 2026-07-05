# QA Review Workflow

Use this workflow for review of current code changes only.

## Inputs

- Use `.codex/templates/qa-report.md`.
- Use this workflow as the QA review step called by `pr`.

## Review Targets

Review the change against:

- `docs/03-frontend.md`
- `docs/04-backend.md`
- `docs/11-conventions.md`
- `docs/12-security.md`

## Review Rules

- Review only the current diff and related files.
- Do not modify files.
- Do not commit or push.
- Call out missing tests, validation, loading states, error handling, or security checks when relevant.
- Treat mismatches with the docs above as review findings.

## Required Output

The final report must include:

- checklist
- pass/fail score
- blocking issues
- non-blocking suggestions
- final recommendation

## Severity

- Blocking issues: broken behavior, security risk, data loss, or clear convention violations that should block merge.
- Non-blocking suggestions: cleanup, polish, or low-risk follow-up items.
