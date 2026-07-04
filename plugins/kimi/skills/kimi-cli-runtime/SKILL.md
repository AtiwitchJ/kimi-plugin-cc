---
name: kimi-cli-runtime
description: Operational guidance for calling the Kimi CLI from this plugin's companion script.
---

# Kimi CLI runtime

The Kimi plugin wraps the local `kimi` CLI. The companion script is implemented and
uses the same command surface in Claude Code and Codex.

## Binary

- Command name: `kimi`
- Install: `irm kimi.google/install.ps1 | iex`
- Authentication: `kimi login`

## Invocation

- Availability probe: `kimi --version`
- Task/review execution: `kimi --print <prompt>`
- Setup output: `node scripts/kimi-companion.mjs setup --json`

If `kimi` is missing or unauthenticated, setup reports actionable next steps. Runtime
commands should not describe the companion as a placeholder.
