# Implementation Plan: Stage 8 — Registry & Shadcn-Style CLI (`packages/cli`)

**Branch**: `009-stage-8-registry` | **Date**: 2026-12-05 | **Spec**: [spec.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/009-stage-8-registry/spec.md)

**Input**: Feature specification from `.buddhi/specs/009-stage-8-registry/spec.md`

## Summary

Implement the full Shadcn-style copy-paste registry and CLI experience for `angular.lk` inside `packages/cli` (`@angular-lk/cli`, binaries `lk` and `angular-lk`), mirroring `.ref/ui/packages/shadcn` and `.ref/ui/packages/registry` while targeting Angular 19–22+ standalone workspaces and Tailwind CSS v4. The package is organized into clean internal modules (`schema/`, `registry/`, `commands/`, `transformers/`, `updaters/`, `mcp/`, `utils/`) with subpath exports (`@angular-lk/cli/registry`, `@angular-lk/cli/schema`, `@angular-lk/cli/mcp`), compiled to ESM via `tsup` and tested with `vitest`. The `angular.lk` repository will also define a root `registry.json` manifest that compiles all Stage 0–7 utilities, services, tokens, 61 UI components, and blocks into static JSON artifacts under `projects/docs/public/r/`.

## Technical Context

**Language/Version**: TypeScript `~6.0.2` (ESM, Node.js >= 20.18.1)

**Primary Dependencies**:
- CLI & UX: `commander`, `prompts`, `ora`, `kleur`, `dedent`, `diff`, `fuzzysort`, `fast-glob`, `execa`
- Schema & Validation: `zod` (v4), `validate-npm-package-name`, `deepmerge`
- AST & CSS Transforms: `ts-morph`, `postcss`
- MCP Server: `@modelcontextprotocol/server` (or `@modelcontextprotocol/sdk` stdio transport)
- Bundler: `tsup`

**Storage**: Static JSON registry files (`registry.json`, `index.json`, `<name>.json`) on disk or served over HTTP/HTTPS; per-project `components.json`

**Testing**: `vitest` (`^5.0.0` in root workspace) with temporary Angular workspace fixtures and mocked HTTP responses (`vi.fn` / `msw`) — no live network calls in unit/integration tests

**Target Platform**: Cross-platform Node.js CLI (Windows, macOS, Linux) targeting Angular 19–22+ standalone projects (`angular.json` single-app and multi-project workspaces)

**Project Type**: Workspace CLI package (`packages/cli`) + static registry manifest (`registry.json` -> `projects/docs/public/r/`)

**Performance Goals**:
- `lk search` / `lk view`: < 300ms against local/cached registry
- `lk build` across full `angular.lk` catalog (~100+ items): < 3s
- `lk mcp` cold startup to `initialize` response: < 500ms

**Constraints**:
- Zero non-protocol output to `stdout` when running `lk mcp` (all notices/errors go to `stderr` or MCP logging)
- Strict path-traversal validation (`isSafeTarget`) before any filesystem write
- No `shell: true` in `execa` package manager invocations; validate all npm package names before installation

**Scale/Scope**: 61 UI components, 5 utils, 4 services, 3 token modules, styles/presets, and 27+ blocks (`login-*`, `signup-*`, `sidebar-*`, `dashboard-01`)

## AGENTS.md & DESIGN.md Compliance Check

*GATE: Verified against `AGENTS.md` and `DESIGN.md`.*

- [x] **Build & test commands adhered to**: `pnpm install`, `ng build lk`, `ng build docs`, `ng test lk --watch=false` remain intact; `packages/cli` integrates via `pnpm-workspace.yaml` (`packages/*`).
- [x] **Architectural constraints respected**: Copies Angular 22 standalone/signal components (`input()`, `output()`, `model()`, `computed()`, `host` bindings, native control flow) and Tailwind v4 `oklch` CSS tokens (`projects/lk/src/styles/tokens.css`, `themes.css`, `presets.css`).
- [x] **Dependencies**: New CLI-only dependencies live in `packages/cli/package.json` (not `projects/lk` library runtime dependencies).

## Architecture & Multi-Angle Trade-off Analysis

### Architectural Lenses

1. **Fewest-slices**:
   - Slice 1 (P1+P3 foundation): `schema/` (`components.json`, `registry.json`, `RegistryItem`) + `utils/` (workspace detection, `isSafeTarget`, package manager detection) + `init` + `build` + root `registry.json`.
   - Slice 2 (P2): `registry/` client (local + remote + namespaced `@org/item` resolution + recursive dependency graph with cycle detection) + `transformers/` (`ts-morph` import rewriter + CSS vars updater) + `add`.
   - Slice 3 (P4+P5): `search`, `view`, and alias-aware `diff`.
   - Slice 4 (P6): `mcp/` `stdio` server reusing `registry/` & `schema/` directly.
2. **Risk-first**:
   - **Import rewriting fidelity**: `projects/lk` components use relative imports (`../../utils/cn`, `../../services/mobile.service`, `../button`). Rewriting them cleanly into either `@/` path aliases (`tsconfig.json` `paths`) or computed relative paths (when no path aliases exist) is the highest-risk transform. Using `ts-morph` AST import-declaration rewriting (instead of fragile regex) and testing both alias and non-alias Angular fixtures de-risks this early.
   - **Untrusted registry security**: Enforcing `isSafeTarget` + `zod` schema parsing + `validate-npm-package-name` before any disk write or package install eliminates path traversal and command injection risks.
3. **Seam-quality**:
   - Keeping `schema/` and `registry/` pure (no `prompts`, `ora`, or `process.exit` calls; throwing typed `RegistryError`s with `suggestion`) allows both CLI commands and the `lk mcp` server to share the exact same resolution, search, and validation engine without coupling to terminal UI.

### Key Design Decisions (`system-design`)

- **Single `packages/cli` with subpath exports vs. two packages (`packages/registry` + `packages/cli`)**:
  - *Choice*: Single `packages/cli` (`@angular-lk/cli`) with subpath exports (`.`, `./registry`, `./schema`, `./mcp`).
  - *Trade-off*: Avoids dual-package build/versioning overhead in `pnpm-workspace.yaml` while preserving clean module boundaries so `packages/registry` can be extracted later with zero API changes if needed.
- **Static Registry Output Location**:
  - *Choice*: Emit compiled registry JSON into `projects/docs/public/r/` via root `registry.json` + `lk build`.
  - *Trade-off*: `angular.json` already copies `projects/docs/public/**/*` into `dist/docs`, so the docs site automatically serves `/r/index.json` and `/r/<name>.json` with zero extra server infrastructure. `REGISTRY_URL` env var overrides the base URL for local/offline dev.

## Security & Safety Controls

1. **Path Traversal Guard (`utils/is-safe-target.ts`)**: Reject null bytes, URL-encoded `..`, control characters, absolute paths outside `cwd`, and any normalized path escaping the project root before writing files.
2. **Safe Package Installation**: Validate every `dependencies` / `devDependencies` entry with `validate-npm-package-name` and invoke the detected package manager (`pnpm`, `npm`, `yarn`, `bun`) via `execa(pm, args)` without `shell: true`.
3. **Schema-First Registry Ingestion**: All remote and local JSON payloads are parsed through Zod schemas before any transformer or file writer runs; remote fetches enforce timeouts and non-2xx error handling.
4. **MCP `stdio` Isolation**: `lk mcp` writes only MCP JSON-RPC frames to `stdout`; diagnostics use `stderr` or `ctx.mcpReq.log`, and errors return `{ isError: true }` without crashing the server.

## Testing & Verification Strategy

- **Unit Tests (`packages/cli/src/**/*.test.ts`)**:
  - `schema/`: Valid/invalid `components.json`, `registry.json`, and all 8 `RegistryItemType` variants.
  - `utils/`: `isSafeTarget` traversal vectors, `get-project-info` on single-app and multi-project `angular.json` fixtures, package manager detection.
  - `transformers/`: `ts-morph` import rewriting for `cn`, sibling `ui` components, `services`, `tokens` — both with `tsconfig.json` `@/*` aliases and relative-path fallback.
  - `registry/`: Recursive `registryDependencies` resolution, deduplication, cycle detection, and `@namespace/item` URL template expansion.
- **Integration Tests**:
  - `init`, `add`, `build`, `search`, `view`, and alias-aware `diff` executed against temporary filesystem fixtures and mocked HTTP (`msw` or `vi.fn`).
  - `mcp`: In-process or spawned `stdio` test verifying `initialize`, `tools/list`, and all 7 `tools/call` handlers (`get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, `get_audit_checklist`).
- **Workspace Smoke Check**:
  - Run `lk build` against root `registry.json` and verify all Stage 0–7 items emit valid JSON under `projects/docs/public/r/` with zero missing source files.

## Project Structure

### Documentation (this feature)

```text
.buddhi/specs/009-stage-8-registry/
├── spec.md              # Feature specification (/specify)
├── plan.md              # This file (/spec-plan)
└── tasks.md             # Task breakdown (/spec-tasks — next step)
```

### Source Code (repository root)

```text
registry.json                          # Official angular.lk registry manifest (Stage 0–7 items)
projects/docs/public/r/                # Compiled static registry JSON output (index.json + <name>.json)
packages/cli/
├── package.json                       # @angular-lk/cli, bin: { lk, angular-lk }, subpath exports
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
└── src/
    ├── index.ts                       # Commander CLI entrypoint (init, add, diff, build, search, view, mcp)
    ├── schema/
    │   └── index.ts                   # Zod schemas: components.json, registry.json, RegistryItem, RegistryFile
    ├── registry/
    │   ├── api.ts                     # Fetch/read registry items, index, search, and namespaced URLs
    │   ├── builder.ts                 # Validate registry.json & compile static JSON artifacts
    │   ├── resolver.ts                # Recursive registryDependencies & npm dependency resolution + cycle guard
    │   └── errors.ts                  # Typed RegistryError with actionable suggestions
    ├── commands/
    │   ├── init.ts                    # Workspace detection, components.json, cn(), Tailwind v4 tokens, deps
    │   ├── add.ts                     # Resolve, transform, conflict-check, write files, install deps
    │   ├── build.ts                   # CLI wrapper around registry/builder
    │   ├── diff.ts                    # Alias-normalized unified diff against upstream registry
    │   ├── search.ts                  # Search/list items across configured registries with pagination
    │   ├── view.ts                    # Inspect item metadata, deps, and files
    │   └── mcp.ts                     # Spawn stdio MCP server
    ├── transformers/
    │   ├── import-transformer.ts      # ts-morph AST import rewriting (alias & relative-path fallback)
    │   └── css-updater.ts             # Tailwind v4 oklch tokens & @theme inline CSS merging
    ├── updaters/
    │   ├── update-files.ts            # Safe file writer with isSafeTarget + --overwrite prompts
    │   └── update-dependencies.ts     # Validated package manager install via execa
    ├── mcp/
    │   ├── index.ts                   # MCP server registration & 7 registry tools
    │   └── utils.ts                   # Formatting, pagination, and audit checklist helpers
    └── utils/
        ├── get-config.ts              # Read/validate components.json & resolve alias paths
        ├── get-project-info.ts        # Detect Angular version, angular.json projects, tsconfig paths, Tailwind CSS
        ├── get-package-manager.ts     # Detect pnpm / npm / yarn / bun
        ├── is-safe-target.ts          # Path traversal & unsafe target guard
        └── logger.ts                  # stderr/spinner logging helpers
```

**Structure Decision**: Single `packages/cli` workspace package with modular internal directories and subpath exports, paired with a root `registry.json` that compiles static JSON artifacts into `projects/docs/public/r/`.

## Complexity Tracking

No `AGENTS.md` violations or architectural trade-offs requiring special exemptions.
