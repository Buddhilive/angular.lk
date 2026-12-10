---
keyword: InstallationPage
---

Install and configure **Angular Layout Kit (`angular.lk`)** in your Angular workspace using the Shadcn-style CLI or by importing the `@buddhilive/lk` library directly.

## Prerequisites

- **Angular** 19–22+ (Angular 22 recommended for native Signal Forms support)
- **Tailwind CSS v4** (`@tailwindcss/postcss` and `tailwindcss`)
- **Node.js** 20.18+ or 22 LTS

## Option 1: CLI Setup (Recommended)

Initialize `components.json`, the `cn()` helper, and Tailwind v4 `oklch` design tokens in an existing Angular workspace:

```bash
npx @buddhilive/cli init
```

The `init` command detects your Angular project (`angular.json`), installs the core styling utilities (`clsx`, `tailwind-merge`, `class-variance-authority`, `@lucide/angular`), scaffolds `cn()`, and injects the base `oklch` CSS variables into your global stylesheet. If `components.json` already exists, `init` automatically delegates to the `update` workflow.

Add components or blocks directly into your source tree with automatic transitive dependency resolution:

```bash
npx @buddhilive/cli add button card dialog tabs switch
```

Update installed components and global CSS tokens against the upstream registry:

```bash
npx @buddhilive/cli update
```

`lk update` reads `components.json`, scans your configured `ui`, `blocks`, `services`, and `components` paths, compares each installed item against the registry, and prompts one by one before replacing modified files. Pass `-y` (`--yes`) to replace all outdated items without prompting, or `--skip-install` to skip installing updated npm dependencies.

Useful CLI commands:

- `lk update [-y] [--skip-install]` — Check installed components against `components.json` and update outdated files and tokens
- `lk search [query]` — Search available components, blocks, and charts
- `lk view <item...>` — Inspect registry metadata, files, and dependencies
- `lk diff <component>` — Compare local files against upstream registry sources
- `lk mcp` — Start the Model Context Protocol (`stdio`) server for AI coding agents (see the [MCP Server guide](/get-started/mcp-server))

## Option 2: Library Package Setup

### 1. Install Dependencies

Install `@buddhilive/lk` alongside its peer and styling dependencies:

```bash
npm install @buddhilive/lk @angular/cdk @lucide/angular class-variance-authority clsx tailwind-merge
```

### 2. Import Stylesheets

Import Tailwind CSS v4 and the `@buddhilive/lk` theme tokens in your global stylesheet (`src/styles.css`):

```css
@import "tailwindcss";
@import "@buddhilive/lk/styles/index.css";
```

### 3. Configure `provideLkTheme()`

Register the runtime theme provider in `src/app/app.config.ts`:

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

### 4. Use Standalone Components

Import any `@buddhilive/lk` directive or component directly into your standalone Angular components:

```ts
import { Component } from '@angular/core';
import { LkButton } from '@buddhilive/lk';

@Component({
  selector: 'app-getting-started',
  imports: [LkButton],
  template: `
    <button lkButton type="button">Get Started</button>
  `,
})
export class GettingStartedComponent {}
```

## Next Steps

- Explore [Theming](/get-started/theming) for the 24 `oklch` color palettes, 8 style presets, and `ThemeService`.
- Review [Utilities](/get-started/utilities) for `cn()` and `cva` variant composition.
- Check [Responsive](/get-started/responsive) for signal-based viewport detection and [Icons](/get-started/icons) for `LkIcon`.
