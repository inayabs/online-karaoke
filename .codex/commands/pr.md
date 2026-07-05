# pr

Prepare the current branch for pull request work.

## Reads

- `.codex/workflows/pr-workflow.md`
- `.codex/workflows/qa-review.md`
- `.codex/templates/pr-body.md`
- `.codex/templates/issue-comment.md`
- `.codex/templates/qa-report.md`

## Scope

- Run the QA review against the current diff first.
- If QA fails, stop and return the QA report only.
- If QA passes, continue with PR preparation.
- Check git status.
- Review changed files.
- Run available lint, build, or test commands.
- Create a commit.
- Push the branch.
- Open a GitHub PR with `gh pr create`.
- Ask which issue number to comment on before posting.
- Generate and post a GitHub issue comment with `gh issue comment`, including the QA report and merge request link.

## Confirm First

Ask before:

- `git add`
- `git commit`
- `git push`
- `gh pr create`
- `gh issue comment`

## Guardrails

- Never commit `.env`, `.env.local`, secrets, credentials, API keys, `node_modules`, `vendor`, build artifacts, or generated cache files.
- Do not run destructive commands.
- Do not change application code unless the user asked for code changes.
