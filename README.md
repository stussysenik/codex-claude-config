# codex-claude-config

```text
$ pwd
/Users/s3nik/Desktop/codex-claude-config

$ tree -L 2
.
|-- AGENTS.md
|-- CLAUDE.md
|-- README.md
|-- claude/
|   `-- settings.example.json
|-- codex/
|   `-- config.toml.example
|-- docs/
|   |-- SKILLS.md
|   `-- VERSIONING.md
|-- package.json
|-- scripts/
|   |-- sync-skills.sh
|   `-- validate-configs.mjs
`-- skills/
    `-- land/
        `-- SKILL.md
```

Private-by-default source of truth for sanitized Codex and Claude Code config, plus the core skills required to keep the workflow reproducible.

## Quick Start

```bash
git clone git@github.com:stussysenik/codex-claude-config.git
cd codex-claude-config
npm install
npm run prepare
./scripts/sync-skills.sh
```

## What Lives Here

- `codex/config.toml.example`: sanitized Codex baseline derived from the current local shape.
- `claude/settings.example.json`: sanitized Claude Code baseline for hooks, MCP servers, and permissions.
- `skills/land/SKILL.md`: vendored core skill so workflow references never point at a missing file.
- `CLAUDE.md` and `AGENTS.md`: tool-specific operating rules for this repo.
- `docs/VERSIONING.md`: how and when to cut `beta/...` tags.
- `docs/SKILLS.md`: how local skill sync works and why the repo vendors skills.

## Source Of Truth

```text
Codex live config    -> ~/.codex/config.toml
Codex machine state  -> ~/.codex/version.json, auth.json, history, sqlite
Claude live config   -> ~/.claude/settings.json, ~/.claude/CLAUDE.md
Repo snapshots       -> sanitized *.example files + vendored skills
```

This repo versions what is safe and reusable. It does not commit auth state, prompt history, sqlite files, local tokens, or private machine paths.

## Skill Sync

The repo fixes `SKILL.md` missing failures by vendoring required skills and syncing them into agent homes.

```bash
./scripts/sync-skills.sh
```

By default the script syncs to:

- `~/.codex/skills`
- `~/.claude/skills`
- `~/.agents/skills` if that directory already exists

## Versioning

This repo uses descriptive beta tags instead of semver.

```text
beta/foundation
beta/private-policy
beta/skills-baseline
beta/codex-template-refresh
```

Cut a new tag when one of these changes materially:

- Codex template behavior
- Claude template behavior
- Vendored skills
- Repo policy in `CLAUDE.md` or `AGENTS.md`

See [docs/VERSIONING.md](docs/VERSIONING.md) for the full policy.

## Validation

```bash
npm run precommit:check
```

That check runs:

- Markdown lint
- Prettier `--check`
- JSON/TOML validation
- vendored skill validation, including `SKILL.md` presence and frontmatter sanity

## Current Baseline

The Codex example mirrors the current local defaults that are actually present today:

- `model = "gpt-5.4"`
- `model_reasoning_effort = "xhigh"`
- trusted and untrusted project entries by absolute path
- a migration notice block for model upgrades

The Claude example is intentionally sanitized because the current live Claude files are symlinked to a non-readable Nix path on this machine. The repo captures the intended shape and policy, not an opaque broken symlink target.
