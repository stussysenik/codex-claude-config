# CLAUDE.md

This repository is private by default.

## Purpose

Version sanitized Codex and Claude Code config, plus the minimum in-repo skills needed to keep the workflow reproducible.

## Hard Rules

- Do not publish this repository or change its visibility without an explicit user request.
- Do not commit auth files, history logs, sqlite files, `.env` secrets, API keys, or machine-specific private paths.
- Keep user-facing config in `.example` files unless the user explicitly asks for live local installation output.
- If a workflow or doc references a skill, the matching `skills/<name>/SKILL.md` must exist in this repo.
- After changing vendored skills, run `./scripts/sync-skills.sh` if the local agent homes need the update.
- Prefer non-interactive git and GitHub CLI commands.

## Repo Working Agreement

- Update `README.md` when changing setup flow, skill sync, or versioning policy.
- Update [docs/VERSIONING.md](docs/VERSIONING.md) when changing tag strategy.
- Keep the repo small and legible; this is a config baseline, not a general prompt-framework monorepo.
- Preserve the private-default posture in both docs and repo settings.
