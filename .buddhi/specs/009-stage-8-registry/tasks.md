---
description: "Task list for Stage 8 — Registry & Shadcn-Style CLI (packages/cli)"
---

# Tasks: Stage 8 — Registry & Shadcn-Style CLI (`packages/cli`)

**Input**: Design documents from `.buddhi/specs/009-stage-8-registry/`
**Prerequisites**: [plan.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/009-stage-8-registry/plan.md), [spec.md](file:///c:/DevDojo/Buddhi/angular.lk/.buddhi/specs/009-stage-8-registry/spec.md)

**Format**: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story identifier (`[US1]`..`[US6]`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize `packages/cli` build, test, TypeScript, and package configuration.

- [x] T001 Configure `packages/cli/package.json` with `@angular-lk/cli` metadata, `bin` (`lk`, `angular-lk`), subpath `exports` (`.`, `./registry`, `./schema`, `./mcp`), scripts (`build`, `dev`, `typecheck`, `test`), and CLI/AST/MCP dependencies
- [x] T002 [P] Create `packages/cli/tsconfig.json`, `packages/cli/tsup.config.ts`, and `packages/cli/vitest.config.ts`
- [x] T003 Install workspace dependencies via `pnpm install` (verify `packages/cli` links cleanly in `pnpm-workspace.yaml`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core schemas, workspace detection, security guards, and CLI entrypoint required before any user story.

**⚠️ CRITICAL**: No user story implementation begins until this phase is complete.

- [x] T004 [P] Define Zod v4 schemas for `components.json` (`ComponentsConfig`), `registry.json`, `RegistryItem` (`ui`, `block`, `lib`, `service`, `style`, `theme`, `file`, `page`), and `RegistryFile` in `packages/cli/src/schema/index.ts`
- [x] T005 [P] Implement `RegistryError` and error codes in `packages/cli/src/registry/errors.ts` and `logger` helpers (`stderr`-safe) in `packages/cli/src/utils/logger.ts`
- [x] T006 [P] Implement `isSafeTarget` path-traversal guard in `packages/cli/src/utils/is-safe-target.ts`
- [x] T007 [P] Implement `getPackageManager` (`pnpm`, `npm`, `yarn`, `bun`) in `packages/cli/src/utils/get-package-manager.ts`
- [x] T008 Implement `getProjectInfo` (detect Angular 19–22+ version, `angular.json` single/multi-project roots, `tsconfig.json` path aliases, Tailwind CSS v4 entry) in `packages/cli/src/utils/get-project-info.ts`
- [x] T009 Implement `getConfig` / `resolveConfigPaths` (`components.json` read/write/validation) in `packages/cli/src/utils/get-config.ts`
- [x] T010 [P] Write foundational unit tests for `schema`, `isSafeTarget`, `getPackageManager`, and `getProjectInfo` in `packages/cli/src/schema/index.test.ts` and `packages/cli/src/utils/utils.test.ts`
- [x] T011 Create Commander CLI entrypoint with `--help` and `--version` in `packages/cli/src/index.ts`

**Checkpoint**: Foundation ready — `packages/cli` builds and foundational unit tests pass.

---

## Phase 3: User Story 1 — Initialize an Angular Workspace (`lk init`) (Priority: P1) 🎯 MVP

**Goal**: Detect an Angular standalone workspace, generate `components.json`, scaffold `cn()`, inject Tailwind v4 `oklch` tokens, and install base dependencies.

**Independent Test**: Run `lk init --defaults` in a temporary Angular standalone workspace (and multi-project `angular.json` fixture) and verify `components.json`, `cn.ts`, updated `styles.css`, and package installation.

### Tests for User Story 1

- [x] T012 [P] [US1] Write unit/integration tests for `init` (single-app, multi-project `angular.json`, existing `components.json` guard, unsupported workspace error) in `packages/cli/src/commands/init.test.ts`

### Implementation for User Story 1

- [x] T013 [P] [US1] Implement Tailwind v4 `oklch` base-color and style-preset CSS updater in `packages/cli/src/transformers/css-updater.ts`
- [x] T014 [P] [US1] Implement validated dependency installer (`validate-npm-package-name` + `execa` without `shell: true`) in `packages/cli/src/updaters/update-dependencies.ts`
- [x] T015 [US1] Implement `init` command (`--defaults`, `--yes`, `--force`, `--project`, `--cwd`, `cn.ts` scaffolding) in `packages/cli/src/commands/init.ts` and wire into `packages/cli/src/index.ts`

**Checkpoint**: User Story 1 (`lk init`) is independently functional and tested.

---

## Phase 4: User Story 2 — Add Components, Blocks, and Services (`lk add`) (Priority: P2)

**Goal**: Resolve registry items (built-in, `@namespace/item`, local file, HTTP/HTTPS URL), recursively resolve `registryDependencies` with cycle detection, rewrite Angular imports, and write files safely.

**Independent Test**: Run `lk add button dialog --yes` in an initialized Angular fixture and verify files, rewritten imports (both alias and relative fallback), and transitive dependency installation.

### Tests for User Story 2

- [x] T016 [P] [US2] Write unit tests for `registry/api.ts` and `registry/resolver.ts` (transitive deps, deduplication, cycle detection, `@namespace/item` resolution, HTTP errors) in `packages/cli/src/registry/registry.test.ts`
- [x] T017 [P] [US2] Write unit tests for `ts-morph` import rewriting (alias mode & relative-path fallback) in `packages/cli/src/transformers/import-transformer.test.ts`
- [x] T018 [P] [US2] Write integration tests for `add` (new install, `--overwrite` / conflict prompt, missing `components.json`) in `packages/cli/src/commands/add.test.ts`

### Implementation for User Story 2

- [x] T019 [P] [US2] Implement registry HTTP/local/namespaced fetch client in `packages/cli/src/registry/api.ts`
- [x] T020 [US2] Implement recursive `registryDependencies` & npm dependency graph resolver with cycle detection in `packages/cli/src/registry/resolver.ts`
- [x] T021 [P] [US2] Implement `ts-morph` AST import transformer (rewriting `cn`, sibling `ui`, `services`, `tokens` to aliases or relative paths) in `packages/cli/src/transformers/import-transformer.ts`
- [x] T022 [US2] Implement safe file writer (`isSafeTarget`, conflict detection, `--overwrite`) in `packages/cli/src/updaters/update-files.ts`
- [x] T023 [US2] Implement `add` command (`--yes`, `--overwrite`, `--no-install`, `--cwd`) in `packages/cli/src/commands/add.ts` and wire into `packages/cli/src/index.ts`

**Checkpoint**: User Stories 1 & 2 (`lk init` + `lk add`) work end-to-end.

---

## Phase 5: User Story 3 — Registry Schema & Static Registry Builder (`lk build` & `registry.json`) (Priority: P3)

**Goal**: Validate `registry.json` manifests, compile static `<name>.json` + `index.json` artifacts, and generate the official `angular.lk` static registry from `projects/lk` & `projects/docs`.

**Independent Test**: Run `lk build` on a test manifest and on the root `registry.json`, verifying schema validation errors on invalid inputs and valid JSON output under `projects/docs/public/r/`.

### Tests for User Story 3

- [x] T024 [P] [US3] Write unit/integration tests for `registry/builder.ts` and `commands/build.ts` (valid compilation, missing file error, invalid schema error) in `packages/cli/src/commands/build.test.ts`

### Implementation for User Story 3

- [x] T025 [US3] Implement static registry compiler (`registry.json` -> `<name>.json` + `index.json`) in `packages/cli/src/registry/builder.ts`
- [x] T026 [US3] Implement `build` command (`--output`, `--cwd`) in `packages/cli/src/commands/build.ts` and wire into `packages/cli/src/index.ts`
- [x] T027 [US3] Author root `registry.json` (plus generator script if needed) covering `projects/lk` utils, services, tokens, styles, 61 UI components, and Stage 7 blocks, and build static output to `projects/docs/public/r/`

**Checkpoint**: `lk build` compiles 100% of `angular.lk` Stage 0–7 items into `projects/docs/public/r/`.

---

## Phase 6: User Story 4 — Search and Inspect Registry Items (`lk search` & `lk view`) (Priority: P4)

**Goal**: Search/list items across configured registries with pagination and inspect full item metadata/files before installing.

**Independent Test**: Run `lk search dialog --limit 5` and `lk view card` against mocked/static registry data and verify accurate results and formatting.

### Tests for User Story 4

- [ ] T028 [P] [US4] Write tests for `search` (query filtering, `--limit`, `--offset`, custom registries) and `view` (item metadata, missing item error) in `packages/cli/src/commands/search-view.test.ts`

### Implementation for User Story 4

- [ ] T029 [P] [US4] Implement `search` command using `fuzzysort` and pagination in `packages/cli/src/commands/search.ts`
- [ ] T030 [P] [US4] Implement `view` command in `packages/cli/src/commands/view.ts`
- [ ] T031 [US4] Wire `search` and `view` into `packages/cli/src/index.ts`

**Checkpoint**: `lk search` and `lk view` work independently against built-in and custom registries.

---

## Phase 7: User Story 5 — Compare Local Components Against Upstream (`lk diff`) (Priority: P5)

**Goal**: Compare locally installed components against upstream registry versions after normalizing alias imports, outputting readable unified diffs.

**Independent Test**: Modify one line in a locally installed component in a fixture workspace, run `lk diff <component>`, and verify zero false positives from alias rewriting and accurate line-level diff output.

### Tests for User Story 5

- [ ] T032 [P] [US5] Write tests for `diff` (identical after alias rewrite, modified file diff, not-installed error) in `packages/cli/src/commands/diff.test.ts`

### Implementation for User Story 5

- [ ] T033 [US5] Implement alias-normalized `diff` command using `diff` package in `packages/cli/src/commands/diff.ts` and wire into `packages/cli/src/index.ts`

**Checkpoint**: `lk diff` accurately detects local vs upstream changes without alias false positives.

---

## Phase 8: User Story 6 — MCP Server for AI Coding Agents (`lk mcp`) (Priority: P6)

**Goal**: Run a `stdio` MCP server exposing the 7 registry tools for AI coding agents.

**Independent Test**: Exercise `lk mcp` over `stdio` with `initialize`, `tools/list`, and all 7 `tools/call` requests, verifying valid JSON-RPC responses and `isError: true` handling.

### Tests for User Story 6

- [x] T034 [P] [US6] Write MCP `stdio` integration tests covering `tools/list` and all 7 tool handlers + error paths in `packages/cli/src/mcp/mcp.test.ts`

### Implementation for User Story 6

- [x] T035 [P] [US6] Implement MCP formatting, pagination, and audit checklist helpers in `packages/cli/src/mcp/utils.ts`
- [x] T036 [US6] Implement `createServer()` and the 7 MCP tools (`get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, `get_audit_checklist`) in `packages/cli/src/mcp/index.ts`
- [x] T037 [US6] Implement `mcp` command (`stdio` transport) in `packages/cli/src/commands/mcp.ts` and wire into `packages/cli/src/index.ts`

**Checkpoint**: All 6 user stories are independently functional and tested.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Workspace scripts, documentation, and final end-to-end verification.

- [x] T038 [P] Add convenience scripts (`cli:build`, `cli:test`, `registry:build`) to root `package.json` and update `packages/cli/README.md`
- [x] T039 [P] Update Stage 8 checklist in `.buddhi/COMPONENTS.md` (and `COMPONENTS.md` if mirrored)
- [x] T040 Run full verification suite: `pnpm --filter @angular-lk/cli build`, `pnpm --filter @angular-lk/cli test`, `lk build` on root `registry.json`, `ng build lk`, and `ng test lk --watch=false`

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phases 3–8 (US1–US6)** → **Phase 9 (Polish)**.
- Within each user story, tests are written first (`[P]`), then core modules, then command wiring.
- **US1 (`init`)** is the MVP slice; **US2 (`add`)** builds on `init`'s `components.json` and `cn()` setup; **US3 (`build`)**, **US4 (`search`/`view`)**, **US5 (`diff`)**, and **US6 (`mcp`)** can proceed in parallel after Phase 2 (with US5 reusing `import-transformer` from US2).
