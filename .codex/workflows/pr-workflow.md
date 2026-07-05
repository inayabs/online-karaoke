# PR Workflow

Use this workflow when preparing the current branch for pull request work.

## Inputs

- Read `.codex/commands/pr.md`.
- Read `.codex/workflows/qa-review.md`.
- Use `.codex/templates/pr-body.md`.
- Use `.codex/templates/issue-comment.md`.
- Use `.codex/templates/qa-report.md`.

## Workflow

1. Check `git status`.
2. Review changed files.
3. Run the QA review on the current diff only.
4. If QA fails, return the QA report and stop.
5. If QA passes, run available lint, build, or test commands.
6. Prepare a commit message.
7. Ask before `git add`.
8. Ask before `git commit`.
9. Ask before `git push`.
10. Ask before `gh pr create`.
11. Ask which issue number to comment on.
12. Ask before `gh issue comment`.

## Rules

- Do not run destructive commands.
- Do not commit `.env`, `.env.local`, secrets, credentials, API keys, `node_modules`, `vendor`, build artifacts, or generated cache files.
- Keep the PR scoped to the current change.
- Use `gh` for GitHub PR and issue actions.

## PR Content

- PR body must use `.codex/templates/pr-body.md`.
- Issue comments must use `.codex/templates/issue-comment.md` and include the QA report from `.codex/templates/qa-report.md`.
- Issue comments must include the target issue number and the merge request / pull request link.
- Include what changed, how it was validated, and any known risks.
