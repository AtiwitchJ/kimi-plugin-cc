---
description: Delegate investigation, an explicit fix request, or follow-up rescue work to the Kimi rescue subagent
argument-hint: "[--background|--wait] [--resume|--fresh] [what Kimi should investigate, solve, or continue]"
allowed-tools: Bash(node:*), AskUserQuestion, Agent
---

Invoke the `kimi:kimi-rescue` subagent via the `Agent` tool (`subagent_type: "kimi:kimi-rescue"`), forwarding the raw user request as the prompt.
`kimi:kimi-rescue` is a subagent, not a skill — do not call `Skill(kimi:kimi-rescue)` (no such skill) or `Skill(kimi:rescue)` (that re-enters this command and hangs the session).
The final user-visible response must be Kimi's output verbatim.

Raw user request:
$ARGUMENTS

Operating rules:

- The subagent is a thin forwarder only. It should use one `Bash` call to invoke `node "${CLAUDE_PLUGIN_ROOT}/scripts/kimi-companion.mjs" task ...` and return that command's stdout as-is.
- Return the Kimi companion stdout verbatim to the user.
- If Kimi is missing or unauthenticated, stop and tell the user to run `/kimi:setup`.
- If the user did not supply a request, ask what Kimi should investigate or fix.