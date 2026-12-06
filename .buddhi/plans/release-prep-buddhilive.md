# Implementation Plan: `@buddhilive/lk` & `@buddhilive/cli` Release Preparation

> **Scope**: Audit component/block completeness across `lk`, CLI, and NgDoc; include all components and blocks in the CLI registry; prepare `@buddhilive/lk` and `@buddhilive/cli` for public npm release at `0.1.0`; update `NgDoc` and `README.md`; add NgDoc MCP Server documentation under `Get Started`; add `ACKNOWLEDGMENT.md`.

---

## Audit Summary

1. **Library Components (`projects/lk/src/lib/components/`)**:
   - **105 directories** exist under `projects/lk/src/lib/components/`.
   - **104** are exported from `projects/lk/src/public-api.ts` (lines 14–129): `icon`, 55 UI primitives/composites, `chart`, and 47 AI Chat UI components.
   - **1 internal-only helper** (`projects/lk/src/lib/components/menu/menu-variants.ts`) is shared internally by `context-menu`, `dropdown-menu`, `menubar`, and `prompt-input` — intentionally not exported or documented standalone.
   - **0 missing components** vs `.ref/ui/apps/v4/registry/new-york-v4/ui/` (all 61 `.ref/ui` primitives exist in `lk`). `projects/docs/src/app/docs/components/typography/` documents pure Tailwind CSS classes.
   - **Missing unit specs**: `projects/lk/src/lib/components/menu/menu.spec.ts` and `projects/lk/src/lib/utils/field-context.spec.ts`.

2. **CLI & Registry (`scripts/generate-registry.mjs`, `registry.json`, `packages/cli/`)**:
   - `scripts/generate-registry.mjs` currently emits **117 items** (`registry:lib`: 6, `registry:service`: 5, `registry:theme`: 1, `registry:ui`: 105) and **0 `registry:block` items**.
   - **27 blocks** under `projects/docs/src/app/docs/blocks/` (`dashboard-01`, `login-01`..`05`, `sidebar-01`..`16`, `signup-01`..`05`, plus `shared/sidebar-data.ts`) and `projects/docs/src/app/examples/chat-ui/` are missing from `registry.json` and `projects/docs/public/r/`.
   - `packages/cli/src/transformers/import-transformer.ts` (lines 147–155) only checks `specifier === 'lk'` and needs to also handle `'@buddhilive/lk'`.
   - `packages/cli/src/mcp/index.ts`, `packages/cli/src/mcp/utils.ts`, `packages/cli/src/registry/api.ts`, and `packages/cli/src/commands/search.ts` still reference `@angular-lk` / `angular-lk` and hardcode `version: '0.1.0'`.

3. **Release Packaging (`projects/lk/`, `packages/cli/`, `package.json`)**:
   - `projects/lk/package.json` is `"lk"` (`0.0.1`), missing `publishConfig`, `license`, metadata, and several peer dependencies (`@angular/platform-browser`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-angular`, optional `echarts`/`marked`/`shiki`).
   - `projects/lk/ng-package.json` is missing, so `ng build lk` does not copy `src/styles/*.css` or `LICENSE` into `dist/lk/`, leaving `./styles/*.css` exports dangling.
   - `packages/cli/package.json` is `"@angular-lk/cli"` (`0.1.0`) with `"private": true` and lacks `publishConfig` and repository metadata.
   - Root `LICENSE` is missing, and `projects/lk/README.md` is still Angular CLI boilerplate.

---

## Ordered Implementation Steps

### Step 1: Registry Completeness — Add All Blocks & Missing Specs
- **Update `scripts/generate-registry.mjs`**:
  - Build a symbol-to-registry-item lookup map from `projects/lk/src/public-api.ts` / `projects/lk/src/lib/` (`Lk*`, utilities, services) so `from 'lk'` / `from '@buddhilive/lk'` imports in blocks resolve to `registryDependencies`.
  - Add Stage 5 (`registry:block`) scanning `projects/docs/src/app/docs/blocks/`:
    - Register `projects/docs/src/app/docs/blocks/shared/sidebar-data.ts` as `shared-sidebar-data` (`registry:block`) so relative `../shared/sidebar-data` imports resolve under `<blocks>/shared/sidebar-data.ts`.
    - Register all 27 block directories (`dashboard-01`, `login-01`..`05`, `sidebar-01`..`16`, `signup-01`..`05`), excluding `ng-doc.*` and `*-preview.component.ts`, with `categories: ['blocks', <group>]`, npm `dependencies`, and `registryDependencies`.
    - Register `projects/docs/src/app/examples/chat-ui/` (`example-chat-ui`) if appropriate, with `target` paths under `<blocks>/chat-ui/`.
- **Update `packages/cli/src/transformers/import-transformer.ts`**:
  - Handle both `'lk'` and `'@buddhilive/lk'` specifiers when rewriting imports (lines 147–155).
  - Support `projects/docs/src/app/examples/` stripping if `example-chat-ui` is registered.
- **Add missing library unit tests**:
  - `projects/lk/src/lib/components/menu/menu.spec.ts`
  - `projects/lk/src/lib/utils/field-context.spec.ts`

### Step 2: Update CLI Branding & Registry Defaults (`@buddhilive/cli`)
- **`packages/cli/package.json`**:
  - Set `"name": "@buddhilive/cli"`, `"version": "0.1.0"`, remove `"private": true`.
  - Add `"publishConfig": { "access": "public" }`, `repository`, `homepage`, `bugs`, `keywords`.
  - Keep `"bin": { "lk": "./dist/index.js", "angular-lk": "./dist/index.js" }` and `exports`.
- **CLI source & test updates**:
  - `packages/cli/src/registry/api.ts` (lines 134, 182): support `@buddhilive` / `@buddhilive/lk` default namespace (keep `@angular-lk` fallback if needed).
  - `packages/cli/src/commands/search.ts` (line 29): update default namespace.
  - `packages/cli/src/mcp/index.ts` (lines 38–39, 57, 86, 127, 194): read `version` from `package.json`, update default namespace.
  - `packages/cli/src/mcp/utils.ts` (line 54): emit `${runner} @buddhilive/cli add ...`.
  - `packages/cli/README.md`: update heading and command examples to `@buddhilive/cli`.
  - `packages/cli/src/mcp/mcp.test.ts` & `packages/cli/src/commands/build.test.ts` & `packages/cli/src/commands/add.test.ts`: update namespace assertions and add `registry:block` build/add tests.

### Step 3: Prepare `@buddhilive/lk` & Root Workspace for Release
- **Create `LICENSE`** (MIT) at repository root.
- **Create `projects/lk/ng-package.json`**:
  - Configure `dest: "../../dist/lk"`, `lib.entryFile: "src/public-api.ts"`, and `assets` to copy `src/styles/*.css` to `styles/` and `../../LICENSE` into `dist/lk/`.
- **Update `projects/lk/package.json`**:
  - Set `"name": "@buddhilive/lk"`, `"version": "0.1.0"`, `"license": "MIT"`, `"description"`, `"publishConfig": { "access": "public" }`, `repository`, `homepage`, `bugs`, `keywords`.
  - Expand `peerDependencies` (`@angular/platform-browser`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-angular`) and `peerDependenciesMeta` (optional `echarts`, `marked`, `shiki`).
  - Align `exports` (`./styles/*.css` -> `./styles/*.css` in built package).
- **Update `projects/lk/README.md`**:
  - Replace Angular CLI boilerplate with `@buddhilive/lk` installation, Tailwind v4 CSS imports, `provideLkTheme()`, standalone usage, and link to `ACKNOWLEDGMENT.md`.
- **Update root `package.json`** (lines 11–12):
  - Update `--workspace=@angular-lk/cli` to `--workspace=@buddhilive/cli`.
- **Verify root `.npmrc`** before publishing.

### Step 4: Update `NgDoc`, `README.md`, Add MCP Server Docs & `ACKNOWLEDGMENT.md`
- **Add NgDoc MCP Server page under `Get Started`**:
  - Create `projects/docs/src/app/docs/get-started/mcp-server/ng-doc.page.ts` (`title: 'MCP Server'`, `category: GetStartedCategory`, `order: 6`).
  - Create `projects/docs/src/app/docs/get-started/mcp-server/index.md` documenting `npx @buddhilive/cli mcp` (`lk mcp`), `stdio` transport, client configs (Claude Desktop, Cursor, VS Code, Windsurf), and all 7 MCP tools (`get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, `get_audit_checklist`).
- **Update existing NgDoc & home pages** (`@buddhilive/lk` & `@buddhilive/cli`):
  - `projects/docs/src/app/docs/get-started/installation/index.md` (add link to MCP Server page + update package/CLI names)
  - `projects/docs/src/app/docs/get-started/theming/index.md`
  - `projects/docs/src/app/docs/get-started/utilities/index.md`
  - `projects/docs/src/app/docs/get-started/responsive/index.md`
  - `projects/docs/src/app/docs/ai-chat-ui/code-block/code-block-demo.component.ts`
  - `projects/docs/src/app/docs/ai-chat-ui/snippet/snippet-demo.component.ts`
  - `projects/docs/src/app/home/home.component.ts` (update CLI commands and `AI Chat UI` count to `47 primitives`)
- **Update root `README.md`**:
  - Update package names (`@buddhilive/lk`, `@buddhilive/cli`), accurate component counts (104 components & primitives, 27 blocks, 71 chart variants), and link to `ACKNOWLEDGMENT.md`.
- **Create `ACKNOWLEDGMENT.md`** at repository root:
  - Acknowledge **shadcn/ui** (`ui.shadcn.com` / `github.com/shadcn-ui/ui`, MIT) for design, token, registry, CLI, and block inspiration, alongside Angular/CDK, Tailwind CSS v4, Lucide, Apache ECharts, NgDoc, and MCP SDK.

---

## Verification Matrix

| Step | Command | Pass Criteria |
| --- | --- | --- |
| 1. Library build | `ng build lk` | Exits 0; `dist/lk/package.json`, `dist/lk/styles/*.css`, `README.md`, `LICENSE` present |
| 2. Library unit tests | `ng test lk --watch=false` | All specs pass (including new `menu.spec.ts` & `field-context.spec.ts`) |
| 3. CLI build & typecheck | `npm run cli:build` & `npm run typecheck --workspace=@buddhilive/cli` | `tsup` emits ESM + `.d.ts` for all 4 exports; `tsc --noEmit` exits 0 |
| 4. CLI unit tests | `npm run cli:test` | All Vitest suites pass (including `mcp.test.ts`, `build.test.ts`, `add.test.ts`) |
| 5. Registry build | `npm run registry:build` | `registry.json` and `projects/docs/public/r/` include all 105+ UI/lib/service/theme items AND all 27+ `registry:block` items |
| 6. Docs build | `ng build docs` | NgDoc + Vite build succeeds with new `MCP Server` page under `Get Started` |
| 7. Package dry-run | `npm pack --dry-run` in `dist/lk` and `packages/cli` | Clean tarballs with no stray test/source files; `access: public` ready |
