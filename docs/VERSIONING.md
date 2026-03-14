# Versioning

This repo uses descriptive beta tags instead of semver.

## Why

- The repo is a private operating baseline, not a public package with API compatibility promises.
- Tag names should explain what changed.
- Config, skills, and policy evolve in uneven steps, so descriptive milestones are clearer than `v0.x.y`.

## Tag Format

Use:

```text
beta/<change-name>
```

Examples:

- `beta/foundation`
- `beta/private-defaults`
- `beta/skills-baseline`
- `beta/claude-settings-refresh`
- `beta/codex-trust-template`

## When To Tag

Cut a new tag after a meaningful, reviewable change to:

- `codex/config.toml.example`
- `claude/settings.example.json`
- vendored skills in `skills/`
- repo policy in `CLAUDE.md` or `AGENTS.md`
- setup or sync behavior in `scripts/`

## What Not To Tag

Do not cut a new tag for:

- typo-only doc edits
- whitespace-only formatting churn
- local-only experiments that never become baseline policy

## Release Habit

1. Make the config or skill change.
2. Run `npm run precommit:check`.
3. Commit with a focused message.
4. Create a descriptive beta tag.
5. Push branch and tag.
