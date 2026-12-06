---
keyword: McpServerPage
---

The `@buddhilive/cli` package includes a built-in **Model Context Protocol (MCP)** server (`lk mcp`) over `stdio`. AI coding assistants can browse, search, inspect, and generate install commands for `angular.lk` components, blocks, services, and utilities directly from configured registries.

## Starting the Server

Run the MCP server over `stdio` using `npx` or the local `lk` binary:

```bash
npx @buddhilive/cli mcp
```

Or if installed globally / locally in your workspace:

```bash
lk mcp
```

## Client Configuration

### Claude Desktop / Cursor / Windsurf

Add the `angular-lk` server entry to your MCP configuration file (for example `.cursor/mcp.json` or `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "angular-lk": {
      "command": "npx",
      "args": ["-y", "@buddhilive/cli", "mcp"]
    }
  }
}
```

### VS Code

Add the server to `.vscode/mcp.json`:

```json
{
  "servers": {
    "angular-lk": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@buddhilive/cli", "mcp"]
    }
  }
}
```

> **Workspace Detection**: Every tool accepts an optional `cwd` parameter and reads `components.json` from that workspace to resolve custom registries and detect your package manager (`npm`, `pnpm`, `yarn`, or `bun`).

## Available MCP Tools

| Tool | Parameters | Description |
| --- | --- | --- |
| `get_project_registries` | `cwd?` | Lists `@buddhilive` and any custom registries configured in `components.json`. |
| `list_items_in_registries` | `registries?`, `limit?`, `offset?`, `cwd?` | Paginated listing of available components, blocks, services, and utilities. |
| `search_items_in_registries` | `query`, `registries?`, `limit?`, `offset?`, `cwd?` | Fuzzy search across item `name`, `title`, and `description`. |
| `view_items_in_registries` | `items`, `cwd?` | Returns full source files, npm dependencies, and `registryDependencies` for one or more items. |
| `get_item_examples_from_registries` | `query`, `registries?`, `cwd?` | Finds `registry:block` examples matching the query. |
| `get_add_command_for_items` | `items`, `cwd?` | Generates the package-manager-specific `@buddhilive/cli add ...` command. |
| `get_audit_checklist` | — | Returns the post-install verification checklist (imports, Tailwind v4 tokens, `ng build`, WCAG 2.2 AA). |

## Example Agent Workflow

1. Ask your assistant to search for components or blocks (`search_items_in_registries`).
2. Inspect full source and dependencies (`view_items_in_registries`) or block examples (`get_item_examples_from_registries`).
3. Generate the install command (`get_add_command_for_items`) and run `npx @buddhilive/cli add ...`.
4. Verify the installation against `get_audit_checklist`.
