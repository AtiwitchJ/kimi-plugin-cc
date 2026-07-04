---
description: Check whether the local Kimi CLI is ready and authenticated
argument-hint: '[]'
disable-model-invocation: true
allowed-tools: Bash(node:*), Bash(npm:*), AskUserQuestion
---

Run:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/kimi-companion.mjs" setup --json $ARGUMENTS
```

If the result says Kimi is unavailable:
- Use `AskUserQuestion` exactly once to ask whether Claude should install Kimi now.
- Put the install option first and suffix it with `(Recommended)`.
- Use these two options:
  - `Install Kimi (Recommended)`
  - `Skip for now`
- If the user chooses install, tell them to follow the instructions at https://moonshotai.github.io/kimi-cli/ (there is no single scripted install command to run automatically).
- Then rerun:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/kimi-companion.mjs" setup --json $ARGUMENTS
```

If Kimi is already installed:
- Do not ask about installation.

Output rules:
- Present the final setup output to the user.
- If installation was skipped, present the original setup output.
- If Kimi is installed but not authenticated, preserve the guidance to run `!kimi login`.