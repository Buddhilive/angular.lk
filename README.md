# Angular Layout Kit (`angular.lk`)

An accessible, Shadcn-inspired UI component library, block catalog, data-visualization suite, and CLI for **Angular 22** built with native HTML primitives, Angular Signals, and Tailwind CSS v4 `oklch` design tokens.

- **Repository**: [github.com/Buddhilive/angular.lk](https://github.com/Buddhilive/angular.lk)
- **Catalog**: 104 UI components & primitives (56 UI & Data Visualization components + `LkIcon`, 47 AI Chat UI components), 27 fullscreen application blocks, 71 Apache ECharts visualization variants, 24 Shadcn v4 color themes, and 8 style presets.

---

## Workspace Structure

```text
angular.lk/
├── projects/
│   ├── lk/                  # `@buddhilive/lk` core UI component library
│   │   └── src/lib/
│   │       ├── components/  # Standalone UI primitives, composites, charts, AI chat UI
│   │       ├── services/    # ThemeService, MobileService, SidebarService, ToastService
│   │       ├── tokens/      # Theme, style preset, and font definitions
│   │       └── utils/       # cn(), CVA helpers, field context, form adapters
│   └── docs/                # NgDoc documentation app & interactive block previews
│       └── src/app/
│           ├── home/        # Landing page (`/`)
│           └── docs/        # NgDoc categories: components, blocks, data-visualization, ai-chat-ui
├── packages/
│   └── cli/                 # `@buddhilive/cli` (`lk`) & MCP server
└── scripts/                 # Registry generation scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (22 LTS recommended)
- **npm** (or `pnpm`)

### Install Dependencies

```bash
npm install
```

### Development Commands

| Script / Command | Purpose |
| --- | --- |
| `npm run dev` | Build `lk` and serve the NgDoc site on `http://localhost:3000` |
| `npm run start` | Serve the NgDoc site on `http://localhost:3000` |
| `npm run build` | Production build for both `lk` library and `docs` site |
| `npx ng build lk` | Build only the `lk` Angular library (`dist/lk`) |
| `npx ng build docs` | Build only the NgDoc documentation app (`dist/docs`) |
| `npx ng test lk --watch=false` | Run all `lk` Vitest unit test suites |
| `npm run cli:build` | Compile `@buddhilive/cli` (`packages/cli/dist`) |
| `npm run cli:test` | Run `@buddhilive/cli` tests |
| `npm run registry:build` | Generate registry metadata and compile static registry JSON to `projects/docs/public/r` |

---

## Using `@buddhilive/lk` in an Angular App

### 1. Import Styles

Import the Tailwind CSS v4 integration and `@buddhilive/lk` design tokens (`tokens.css`, `themes.css`, `presets.css`) in your global stylesheet (e.g. `src/styles.css`):

```css
@import "tailwindcss";
@import "@buddhilive/lk/styles/index.css";
```

You can also import granular stylesheets if needed:

- `@buddhilive/lk/styles/tokens.css` — Base `:root` and `.dark` `oklch` tokens plus `@theme inline` mappings
- `@buddhilive/lk/styles/themes.css` — 24 Shadcn v4 color themes (`neutral`, `stone`, `zinc`, `gray`, `slate`, `blue`, `emerald`, `violet`, `rose`, `amber`, etc.)
- `@buddhilive/lk/styles/presets.css` — 8 radius/motion style presets (`vega`, `nova`, `maia`, `lyra`, `luma`, `mira`, `rhea`, `sera`)

### 2. Configure Runtime Theming

Register `provideLkTheme()` in `app.config.ts` and inject `ThemeService` wherever you want to switch color mode (`'light' | 'dark' | 'system'`), theme palette, style preset, or typography:

```ts
import { ApplicationConfig } from '@angular/core';
import { provideLkTheme } from '@buddhilive/lk';

export const appConfig: ApplicationConfig = {
  providers: [
    provideLkTheme({
      defaultMode: 'system',
      defaultTheme: 'neutral',
      defaultStyle: 'vega',
    }),
  ],
};
```

> **NgDoc Docs Integration**: In `projects/docs`, `syncThemeAttribute` is set to `false` so NgDoc controls `<html data-theme="auto | light | dark">`, while `provideDocsThemeSync()` keeps NgDoc's `NgDocThemeService` and `lk`'s `ThemeService` (`.dark` class & chart theme) synchronized.

### 3. Import Components

All `@buddhilive/lk` components and directives are standalone and export directly from `@buddhilive/lk`:

```ts
import { Component, signal } from '@angular/core';
import { LkButton, LkCard, LkCardContent, LkCardHeader, LkCardTitle, LkSwitch } from '@buddhilive/lk';

@Component({
  selector: 'app-example',
  imports: [LkButton, LkCard, LkCardContent, LkCardHeader, LkCardTitle, LkSwitch],
  template: `
    <lk-card>
      <lk-card-header>
        <lk-card-title>Notifications</lk-card-title>
      </lk-card-header>
      <lk-card-content class="flex items-center justify-between">
        <lk-switch [(checked)]="enabled" />
        <button lkButton type="button">Save</button>
      </lk-card-content>
    </lk-card>
  `,
})
export class ExampleComponent {
  readonly enabled = signal(true);
}
```

---

## `@buddhilive/cli`

The workspace includes a Shadcn-compatible CLI (`npx @buddhilive/cli` / `lk`) in `packages/cli` for copying component and block sources directly into consumer Angular projects:

- `lk init` — Detect Angular 19–22+ workspace, configure `components.json`, scaffold `cn()`, and inject Tailwind v4 `oklch` tokens (delegates to `update` if `components.json` already exists).
- `lk add <component...>` — Fetch/copy component or block sources, resolve transitive `registryDependencies` and npm dependencies, and rewrite imports to match `components.json` aliases.
- `lk update [-y] [--skip-install]` — Check installed components against `components.json`, prompt one by one to replace outdated files, and update global CSS tokens.
- `lk build` — Validate `registry.json` and compile static `<name>.json` + `index.json` artifacts.
- `lk search [query]` — Search items across configured registries with pagination.
- `lk view <item...>` — Inspect item metadata, dependencies, and files.
- `lk diff <component>` — Compare local component files against upstream registry versions.
- `lk mcp` — Start the `stdio` Model Context Protocol server for AI coding agents.

---

## Architecture & Conventions

Contributors should follow the conventions defined in [`AGENTS.md`](./AGENTS.md) and [`DESIGN.md`](./DESIGN.md):

1. **Native HTML Elements First**: Prefer `<dialog>`, `[popover]`, `<details>`, `<select>`, `<progress>`, `<button>`, and `<input>`; use `@angular/cdk` only when native elements lack positioning or keyboard ergonomics.
2. **Angular 22 Idioms**: Standalone and `OnPush` are defaults (omit `standalone: true` and explicit `changeDetection`). Use signals (`input()`, `output()`, `model()`, `computed()`, `linkedSignal()`), `inject()`, `host` bindings, native control flow (`@if`, `@for`, `@switch`), and Signal Forms (`@angular/forms/signals`) alongside `ControlValueAccessor`.
3. **Styling & Accessibility**: Use Tailwind CSS v4 `oklch` CSS variables, `class-variance-authority` (`cva`), `clsx`, `tailwind-merge`, and `lucide-angular` icons, maintaining WCAG 2.2 AA contrast across light and dark modes.
4. **Documentation**: Add or update NgDoc guides under `projects/docs/src/app/docs/` (`ng-doc.page.ts` + `index.md` + interactive demo components).

---

## Acknowledgments & License

MIT License. See [`LICENSE`](./LICENSE) and [`ACKNOWLEDGMENT.md`](./ACKNOWLEDGMENT.md) for credits and inspiration from the [shadcn/ui](https://ui.shadcn.com) project.

---

## Building & Publishing (Maintainers)

### Component Library (`@buddhilive/lk`)

1. Bump the version in [`projects/lk/package.json`](./projects/lk/package.json).
2. Run the unit tests and build the library:

```bash
npx ng test lk --watch=false
npx ng build lk
```

3. Publish the compiled package from `dist/lk`:

```bash
cd dist/lk
npm publish --access public
```

### CLI (`@buddhilive/cli`)

1. Bump the version in [`packages/cli/package.json`](./packages/cli/package.json).
2. Run the CLI tests, build the CLI, and regenerate the static registry if needed:

```bash
npm run cli:test
npm run cli:build
npm run registry:build
```

3. Publish the CLI workspace package:

```bash
npm publish --workspace=@buddhilive/cli --access public
```
