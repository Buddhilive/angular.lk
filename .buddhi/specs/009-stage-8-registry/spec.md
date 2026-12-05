# Feature Specification: Stage 8 — Registry & Shadcn-Style CLI (`packages/cli`)

**Feature Branch**: `009-stage-8-registry`

**Created**: 2026-12-05

**Status**: Draft

**Input**: User description: "Stage 8 — Registry & Shadcn-Style CLI (packages/cli) as specified in COMPONENTS.md, referring to .ref/ui"

## Clarifications & Scope Decisions

- **CLI Command Scope**: Core Stage 8 commands (`init`, `add`, `diff`, `build`, `mcp`) plus `search` and `view` for registry discovery, backed by a static JSON registry generated from `projects/lk` and `projects/docs`.
- **Workspace & Binary Conventions**: Primary binary `lk` (alias `angular-lk`), `components.json` at project/app root, supporting Angular 19–22+ standalone projects (both single-app and `angular.json` multi-project workspaces) with automatic import rewriting.
- **Registry Extensibility & MCP**: Support core registry item types (`ui`, `block`, `lib`, `service`, `style`, `theme`, `file`, `page`), custom/namespaced `registries` in `components.json`, and a `stdio` MCP server mirroring `.ref/ui/packages/shadcn/src/mcp/`.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Initialize an Angular Workspace (`lk init`) (Priority: P1)

A developer with an existing Angular standalone project (single-app or `angular.json` multi-project workspace) runs `lk init` (or `npx angular-lk init`). The CLI inspects the workspace, detects the Angular version, `tsconfig.json` path aliases, package manager (`pnpm`, `npm`, `yarn`, `bun`), and global stylesheet, prompts for style preset, base color, and target aliases (or accepts `--defaults` / `--yes`), creates `components.json`, installs core runtime utilities (`clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-angular`), scaffolds the `cn()` helper, and writes Tailwind CSS v4 `oklch` design tokens into the project's stylesheet.

**Why this priority**: `init` is the entry point for every `angular.lk` user. Without workspace detection, `components.json`, design tokens, and `cn()`, no copied component can compile or render with the intended theme.

**Independent Test**: Run `lk init --defaults` in a fresh Angular CLI workspace (and in a multi-project `angular.json` workspace with `--project` or interactive selection) and verify that `components.json`, `cn.ts`, updated `styles.css` with `oklch` tokens, and required dependencies are present and `ng build` succeeds.

**Acceptance Scenarios**:

1. **Given** a fresh Angular 19–22+ standalone project with Tailwind CSS v4 configured, **When** the developer runs `lk init --defaults`, **Then** `components.json` is created at the project root, `cn.ts` is written to the configured `utils` alias path, `styles.css` receives the selected base color and style preset CSS variables, and required dependencies are installed using the detected package manager.
2. **Given** an `angular.json` workspace with multiple projects/apps, **When** the developer runs `lk init`, **Then** the CLI detects all application projects, lets the developer select the target project (or accepts a flag), and scopes `components.json`, stylesheet updates, and alias resolution to that project's source root.
3. **Given** an existing `components.json` in the target project, **When** the developer runs `lk init`, **Then** the CLI warns that configuration already exists and requires explicit confirmation or `--force` before overwriting.
4. **Given** an unsupported environment (no `package.json` or no Angular project detected), **When** the developer runs `lk init`, **Then** the CLI exits with a clear, actionable diagnostic message without modifying files.

---

### User Story 2 - Add Components, Blocks, and Services (`lk add`) (Priority: P2)

A developer runs `lk add button dialog` (or `lk add @custom/card` or a registry URL) in an initialized Angular project. The CLI resolves the requested items from the configured registry, recursively resolves internal `registryDependencies` (e.g., `dialog` pulling in `button` or `cn`) and external npm `dependencies`, rewrites internal library import paths to match the developer's `components.json` aliases, merges any required CSS variables or Tailwind theme rules, installs missing npm packages, and writes the Angular component, directive, or block source files directly into the developer's project.

**Why this priority**: Copy-paste component installation is the core value proposition of a Shadcn-style CLI. Once `init` prepares the workspace, `add` delivers working, owned Angular components.

**Independent Test**: In an initialized Angular test workspace, run `lk add button dialog --yes` and verify all component files and transitive registry dependencies are written to the configured `ui` alias directory, imports resolve cleanly, missing npm dependencies are installed, and `ng build` passes.

**Acceptance Scenarios**:

1. **Given** an initialized workspace with `components.json`, **When** the developer runs `lk add button`, **Then** the `button` component files are copied to the configured `ui` directory and internal imports (such as `cn`) are rewritten to match the project's `aliases.utils` path.
2. **Given** a component or block with transitive `registryDependencies` (e.g., `sidebar-01` depending on `sidebar`, `breadcrumb`, `separator`, and `use-mobile`), **When** the developer runs `lk add sidebar-01`, **Then** all transitive registry items and their npm dependencies are resolved, deduplicated, and installed in a single pass.
3. **Given** a target file already exists locally with modifications, **When** the developer runs `lk add <component>` without `--overwrite`, **Then** the CLI prompts per-file (or skips in non-interactive mode without `--overwrite`) rather than silently destroying local edits.
4. **Given** a namespaced registry configured in `components.json` (e.g., `"@acme": "https://acme.example/r/{name}.json"`), **When** the developer runs `lk add @acme/data-table`, **Then** the CLI fetches from the configured URL template, validates the payload against the registry schema, and installs the item.
5. **Given** a project without `components.json`, **When** the developer runs `lk add button`, **Then** the CLI offers to run `init` inline (or instructs the developer to run `lk init` in non-interactive mode) before adding components.

---

### User Story 3 - Define Registry Schema & Build Static Registries (`lk build` & `registry.json`) (Priority: P3)

A library maintainer (for `angular.lk` itself or a third-party Angular component author) defines a `registry.json` manifest listing components, blocks, services, utilities, styles, and themes. Running `lk build` validates the manifest and every referenced source file against the registry schema, reads the source files, and compiles static `<name>.json` registry item files plus a searchable `index.json` into an output directory (such as `projects/docs/public/r/` for static hosting).

**Why this priority**: Both the official `angular.lk` registry and custom third-party registries depend on a formal schema and deterministic build pipeline to produce consumable JSON artifacts.

**Independent Test**: Run `lk build` against a sample `registry.json` (and against `angular.lk`'s own registry manifest) and verify that schema validation catches malformed items and valid items emit self-contained `<name>.json` files and `index.json` in the output directory.

**Acceptance Scenarios**:

1. **Given** a valid `registry.json` referencing Angular component, block, service, and lib files, **When** the author runs `lk build`, **Then** each item is compiled into `<outputDir>/<name>.json` containing its metadata, dependencies, `registryDependencies`, and embedded file contents, along with a top-level `index.json`.
2. **Given** a `registry.json` with an invalid item type, missing required field, or nonexistent file path, **When** the author runs `lk build`, **Then** validation fails with a clear error identifying the item name, field, and file path, and exits non-zero.
3. **Given** the `angular.lk` workspace (`projects/lk` and `projects/docs`), **When** the registry build runs, **Then** all Stage 0–7 utilities, services, UI components, and blocks are emitted as valid static registry JSON items ready for consumption by `lk add`, `lk search`, and `lk view`.

---

### User Story 4 - Search and Inspect Registry Items (`lk search` & `lk view`) (Priority: P4)

A developer discovers available components, blocks, and themes from the terminal without leaving their editor. `lk search [query]` lists or filters items across one or more configured registries with pagination, while `lk view <item...>` displays an item's full metadata, dependencies, file list, and source preview.

**Why this priority**: Improves developer discoverability across 60+ components and 25+ blocks, and reuses the same registry client needed by `add` and `mcp`.

**Independent Test**: Run `lk search button` and `lk view dialog` against a local or static test registry and verify accurate matching, pagination output, and full dependency/file details.

**Acceptance Scenarios**:

1. **Given** a configured registry with components and blocks, **When** the developer runs `lk search dialog`, **Then** matching items are returned with name, type, description, and registry source.
2. **Given** a large registry, **When** the developer runs `lk search --limit 10 --offset 10`, **Then** the CLI returns the requested page and indicates whether more items remain.
3. **Given** a valid item name or namespaced item (`@angular-lk/card`), **When** the developer runs `lk view card`, **Then** the CLI outputs the item's description, npm dependencies, registry dependencies, and target file paths.

---

### User Story 5 - Compare Local Components Against Upstream (`lk diff`) (Priority: P5)

A developer who previously installed components via `lk add` wants to check for upstream updates or see what they customized locally. Running `lk diff [component]` compares local files against the current upstream registry version (accounting for local alias rewriting) and prints a clear unified diff or confirms the component is up to date.

**Why this priority**: Because copy-paste components become user-owned code, `diff` provides a safe upgrade path without blindly overwriting customizations.

**Independent Test**: Modify one line in an installed component file, run `lk diff <component>`, and verify the CLI outputs only the real content difference (not false positives from alias path rewriting).

**Acceptance Scenarios**:

1. **Given** an unmodified locally installed component matching the upstream registry, **When** the developer runs `lk diff button`, **Then** the CLI reports no differences found.
2. **Given** a locally modified component or an updated upstream registry item, **When** the developer runs `lk diff button`, **Then** the CLI displays a readable diff highlighting added, removed, and changed lines for each differing file.
3. **Given** a component name that is not installed locally, **When** the developer runs `lk diff unknown`, **Then** the CLI reports that the component was not found locally and exits cleanly.

---

### User Story 6 - MCP Server for AI Coding Agents (`lk mcp`) (Priority: P6)

An AI coding assistant (configured with `lk mcp` via `stdio` transport) queries the user's project `components.json` and configured registries. The MCP server exposes tools to inspect configured registries, list/search/view registry items, fetch component usage examples, generate exact `lk add` CLI commands, and provide a post-install verification checklist.

**Why this priority**: Enables AI agents working in Angular projects to discover and install `angular.lk` components accurately without hallucinating component names, selectors, or dependencies.

**Independent Test**: Spawn `lk mcp` over `stdio` in a test harness, perform an MCP `initialize` + `tools/list` + `tools/call` sequence (`get_project_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_add_command_for_items`), and verify valid MCP JSON-RPC responses.

**Acceptance Scenarios**:

1. **Given** an MCP client connecting to `lk mcp` over `stdio`, **When** the client lists available tools, **Then** the server exposes `get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, and `get_audit_checklist`.
2. **Given** a workspace with `components.json` defining custom registries, **When** the MCP client calls `search_items_in_registries` or `view_items_in_registries`, **Then** the server resolves items from the workspace's configured registries and returns structured results.
3. **Given** an invalid item name or unreachable registry during an MCP tool call, **When** the tool executes, **Then** the server returns an MCP tool error (`isError: true`) with an actionable suggestion rather than crashing the `stdio` process.

---

### Edge Cases

- **No `tsconfig.json` path aliases**: If the user's Angular project uses relative imports without `@/*` path aliases, how does import rewriting behave? The CLI MUST fall back to computing accurate relative import paths between target directories rather than emitting broken `@/` imports.
- **Path traversal & unsafe targets**: Registry item `target` paths or `files[].path` values containing `..` escaping the project root or absolute OS paths MUST be rejected before writing any files.
- **Offline / unreachable remote registry**: Network failures, HTTP non-2xx responses, or invalid JSON from remote registries MUST surface clear error messages with the failing URL and status code, without leaving partial writes on disk.
- **Circular `registryDependencies`**: A registry item graph with cycles (e.g., A → B → A) MUST be detected and resolved without infinite recursion.
- **Angular multi-project & library workspaces**: Workspaces with `projects/<app>` and `projects/<lib>` in `angular.json` MUST be handled cleanly, allowing `--cwd` or `--project` targeting.
- **Dry-run / non-interactive CI usage**: Commands that mutate files (`init`, `add`) SHOULD support non-interactive flags (`--yes`, `--overwrite`, `--defaults`) so CI and automated workflows never hang on prompts.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The CLI MUST expose `lk` (and alias `angular-lk`) with commands `init`, `add`, `diff`, `build`, `search`, `view`, and `mcp`, plus `--help` and `--version`.
- **FR-002**: The CLI MUST define and validate a `components.json` schema tailored for Angular (including `$schema`, `style`, `tailwind` config/css/baseColor/cssVariables, `iconLibrary`, `aliases` for `components`, `ui`, `utils`, `blocks`, `services`, and optional `registries`).
- **FR-003**: The CLI MUST define and validate a `registry.json` and registry item schema supporting item types `registry:ui`, `registry:block`, `registry:lib`, `registry:service`, `registry:style`, `registry:theme`, `registry:file`, and `registry:page`.
- **FR-004**: `lk init` MUST auto-detect Angular workspace metadata (`angular.json`, `tsconfig.json` / `tsconfig.app.json` paths, package manager, Tailwind CSS v4 entry file), scaffold `components.json`, install base dependencies, create `cn()` utility, and apply selected `oklch` base-color and style-preset CSS variables.
- **FR-005**: `lk add` MUST resolve items by short name (default `@angular-lk` registry), namespaced handle (`@org/item`), local file path, or HTTP/HTTPS URL, and recursively resolve all `registryDependencies` with cycle detection.
- **FR-006**: `lk add` MUST transform/rewrite internal registry imports (`cn`, sibling `ui` components, `services`, `tokens`) to match the target project's `components.json` aliases (or relative paths when path aliases are absent), and prevent path traversal outside the workspace root.
- **FR-007**: `lk add` MUST install missing `dependencies` and `devDependencies` using the project's detected package manager (`pnpm`, `npm`, `yarn`, or `bun`) unless `--skip-install` / `--no-install` is specified, and MUST prompt or respect `--overwrite` before replacing modified files.
- **FR-008**: `lk build` MUST validate a `registry.json` manifest, read all referenced source files, and emit compiled `<name>.json` item payloads and an `index.json` catalog to the configured output directory.
- **FR-009**: The `angular.lk` repository MUST include a registry manifest and build configuration that compiles `projects/lk` components, utilities, services, tokens, styles, and `projects/docs` blocks/examples into static registry JSON output.
- **FR-010**: `lk diff` MUST compare locally installed registry item files against upstream registry items after normalizing configured alias paths, displaying unified diffs for modified files.
- **FR-011**: `lk search` and `lk view` MUST query built-in and custom configured registries, supporting query filtering, pagination (`--limit`, `--offset`), and structured inspection output.
- **FR-012**: `lk mcp` MUST run an MCP server over `stdio` exposing `get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, and `get_audit_checklist`, without writing non-protocol logs to `stdout`.

### Key Entities

- **ComponentsConfig (`components.json`)**: Per-project configuration storing chosen `style` preset, `baseColor`, `tailwind.css` path, `iconLibrary`, `aliases` mapping, and custom `registries`.
- **RegistryIndex (`registry.json` / `index.json`)**: Top-level catalog listing available `RegistryItem` entries, homepage/name metadata, and searchable summaries.
- **RegistryItem**: Schema-validated unit of distribution (`name`, `type`, `title`, `description`, `dependencies`, `devDependencies`, `registryDependencies`, `files`, `cssVars`, `css`, `meta`).
- **RegistryFile**: Individual source file entry inside a `RegistryItem` (`path`, `type`, optional `target`, and compiled `content`).
- **WorkspaceInfo**: Detected metadata about the user's Angular project (`framework`, `angularVersion`, `rootDir`, `sourceRoot`, `packageManager`, `tsconfigPaths`, `tailwindCssPath`, `projectName`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Running `lk init --defaults` followed by `lk add button dialog card` in a fresh Angular 22 standalone + Tailwind v4 project completes without manual file edits, and `ng build` succeeds with zero TypeScript or CSS errors.
- **SC-002**: `lk build` compiles 100% of `angular.lk`'s Stage 0–7 items (61 UI components, core utils/services/themes/styles, and blocks) into schema-valid JSON artifacts with zero broken file references.
- **SC-003**: `lk diff` reports zero false-positive differences on a freshly installed component whose imports were rewritten to custom project aliases, and accurately highlights any user-made line edits.
- **SC-004**: `lk mcp` passes automated `stdio` protocol tests for tool discovery and all 7 registry tools, returning valid responses and clean `isError` handling on invalid inputs.
- **SC-005**: Automated unit and integration test suites for `packages/cli` pass cleanly via the workspace test runner.

## Assumptions

- Target user projects use Angular 19+ standalone architecture (default in Angular 19–22+) and Tailwind CSS v4 (CSS-first `@theme` / `@import "tailwindcss"`). Legacy NgModule-only projects are out of scope for automatic scaffolding in v1.
- Built-in `angular.lk` registry items are hosted as static JSON files (e.g., via `projects/docs` public assets or configurable `REGISTRY_URL` environment variable for local/offline testing).
- Package installation delegates to the user's detected package manager CLI (`pnpm`, `npm`, `yarn`, `bun`).
