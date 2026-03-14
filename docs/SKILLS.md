# Skills

Skills are first-class here because a missing `SKILL.md` is a workflow break, not a cosmetic issue.

## Policy

- If the repo references a skill, the repo must vendor that skill.
- Every vendored skill directory must contain a valid `SKILL.md`.
- Core reproducibility beats a large catalog. Keep only the skills required to make the baseline work.

## Current Vendored Skills

- `land`: final validation, commit, push, and merge workflow guidance

## Sync Flow

```bash
./scripts/sync-skills.sh
```

That command mirrors repo-local skills into:

- `~/.codex/skills`
- `~/.claude/skills`
- `~/.agents/skills` when present

## Validation

`npm run validate:configs` checks for:

- missing `SKILL.md`
- missing frontmatter
- missing `name` or `description`

This repo treats skill presence as part of configuration correctness.
