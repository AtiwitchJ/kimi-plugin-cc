# Kimi plugin for Claude Code and Codex

This plugin is for Claude Code and Codex users who want to delegate code reviews or tasks to
Google's Kimi CLI ([kimi.google/docs/cli/using](https://kimi.google/docs/cli/using)).

## What You Get

- `/kimi:review` for a normal read-only review
- `/kimi:adversarial-review` for a steerable challenge review
- `/kimi:rescue`, `/kimi:transfer`, `/kimi:status`, `/kimi:result`, and `/kimi:cancel`
- `/kimi:setup` to verify the CLI and authentication

## Requirements

- **`kimi` CLI** installed locally. Install with: `irm kimi.google/install.ps1 | iex`
- Authentication: run `!kimi login`
- **Node.js 18.18 or later**

## Install in Claude Code

```bash
/plugin marketplace add <your-org>/kimi-plugin-cc
/plugin install kimi@agents-plugin-cc-kimi
```

## Install in Codex

```bash
codex plugin marketplace add ./.agents/plugins/marketplace.json
codex plugin add kimi@agents-plugin-cc-kimi
```

Start a new Codex thread after installing or updating the plugin. Codex-facing skills live
under `plugins/kimi/skills/` and call `plugins/kimi/scripts/kimi-companion.mjs`.

## Runtime

The companion invokes the local `kimi` CLI with `kimi --print <prompt>`. `/kimi:setup`
or `node plugins/kimi/scripts/kimi-companion.mjs setup --json` reports missing
CLI/authentication steps without returning a placeholder error.

## Reference

See `../kilo-plugin-cc/` for the reference implementation this runtime follows.

## License

Apache-2.0
