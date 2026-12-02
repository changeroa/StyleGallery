---
type: Reference
title: StyleGallery MCP Server And Agent Setup
description: Connect Claude Code, Codex, or OmO to StyleGallery and run the stylegallery-mcp server.
---

[Back to README](../README.md) · Next: [Contributing](../CONTRIBUTING.md)

# StyleGallery MCP Server And Agent Setup

## Connect your agent

Installing the package does not make Claude Code, Codex, or OmO use it. Run `setup` once to copy the `stylegallery-search` skill into each agent's user skill folder and register the `stylegallery-mcp` server:

```sh
npm install --global stylegallery
stylegallery setup --dry-run   # show the planned changes
stylegallery setup             # Claude Code, Codex, and OmO, whichever is installed
```

Claude Code gets `~/.claude/skills/stylegallery-search/SKILL.md` and a user-scope `mcpServers.stylegallery` entry in `~/.claude.json`; Codex gets `~/.agents/skills/stylegallery-search/SKILL.md` and `[mcp_servers.stylegallery]` in `~/.codex/config.toml` (or `$CODEX_HOME/config.toml`); OmO shares the `~/.agents/skills` copy with Codex (written once, and kept on `--uninstall --agent omo` while Codex is still detected, and vice versa) and gets `mcpServers.stylegallery` in `~/.omo/agent/mcp.json` (or `$OMO_CODING_AGENT_DIR/mcp.json`). The server runs as `npx -y --package stylegallery stylegallery-mcp`, so it works however the package was installed. Rerunning changes nothing, every modified config file is backed up first as `<file>.bak-stylegallery-<timestamp>`, other settings are preserved, and an existing entry with the same name but different settings is left alone unless you pass `--force`. Use `--agent claude|codex|omo|all`, `--only skill|mcp`, and `--uninstall` to narrow or undo it, then check with `claude mcp list` or `codex mcp list`.

## MCP server

Launch the packaged stdio server with:

```sh
npx --package stylegallery stylegallery-mcp
```

Example MCP client configuration:

```json
{
  "mcpServers": {
    "stylegallery": {
      "command": "npx",
      "args": ["--yes", "--package", "stylegallery", "stylegallery-mcp"]
    }
  }
}
```

The main MCP server exposes governed read operations and compiler execution tools. Configure `SG_COMPILER_ROOT` in its environment to use the compiler. Execution tools declare file and network effects; the knowledge registry remains a read-only API. The frozen read-only server remains available as `bun run sg:mcp:v1`.

The main server also exposes `search` and `read`, the same operations and JSON as the CLI commands, so one server covers Markdown retrieval. The former Material v2 server (`material-*` tools) still runs as `stylegallery-material-mcp` in 0.1.12 with a rename notice on stderr.
