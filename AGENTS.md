# AGENTS.md

## Repo Purpose

This repo versions sanitized Codex and Claude Code config plus vendored core skills.

## Skills

- `land`: use when a change in this repo is ready to commit, push, or merge.

If a file or workflow references a skill, ensure `skills/<name>/SKILL.md` exists in this repo before relying on it.

## Guardrails

- Keep the repo private by default.
- Never commit secrets, auth state, history logs, sqlite files, or local machine-only paths.
- Keep reusable config in `.example` files.
- Keep repo-local skills authoritative and sync them outward with `./scripts/sync-skills.sh`.
