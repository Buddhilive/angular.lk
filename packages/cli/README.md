# `@buddhilive/cli`

Shadcn-style CLI (`lk` / `angular-lk`) and registry tooling for Angular Layout Kit (`angular.lk`).

## Usage

```bash
npx @buddhilive/cli init
npx @buddhilive/cli add button card dialog
```

## Commands

- `lk init` — Detect Angular 19–22+ workspace, configure `components.json`, scaffold `cn()`, and inject Tailwind v4 `oklch` tokens.
- `lk add <component...>` — Fetch/copy component or block sources, resolve transitive `registryDependencies` & npm dependencies, and rewrite imports to match `components.json` aliases.
- `lk build` — Validate `registry.json` and compile static `<name>.json` + `index.json` artifacts.
- `lk search [query]` — Search items across configured registries with pagination.
- `lk view <item...>` — Inspect item metadata, dependencies, and files.
- `lk diff <component>` — Compare local component files against upstream registry versions (alias-normalized).
- `lk mcp` — Start the `stdio` Model Context Protocol server for AI coding agents.
