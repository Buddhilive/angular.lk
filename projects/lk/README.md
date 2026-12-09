# `@buddhilive/lk`

An accessible, Shadcn-inspired UI component library, data-visualization suite, and AI chat UI kit for **Angular 22** built with native HTML primitives, Angular Signals, and Tailwind CSS v4 `oklch` design tokens.

- **Documentation**: [angular.lk](https://angular.lk)
- **Repository**: [github.com/Buddhilive/angular.lk](https://github.com/Buddhilive/angular.lk)

## Installation

### Option 1: Copy-Paste CLI (Recommended)

Use [`@buddhilive/cli`](https://www.npmjs.com/package/@buddhilive/cli) to copy component and block sources directly into your Angular workspace:

```bash
npx @buddhilive/cli init
npx @buddhilive/cli add button card dialog tabs switch
```

### Option 2: Library Package

```bash
npm install @buddhilive/lk @angular/cdk @lucide/angular class-variance-authority clsx tailwind-merge
```

Import Tailwind CSS v4 and `@buddhilive/lk` tokens in your global stylesheet (`src/styles.css`):

```css
@import "tailwindcss";
@import "@buddhilive/lk/styles/index.css";
```

Register `provideLkTheme()` in `src/app/app.config.ts`:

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

Import standalone components directly:

```ts
import { Component } from '@angular/core';
import { LkButton } from '@buddhilive/lk';

@Component({
  selector: 'app-example',
  imports: [LkButton],
  template: `<button lkButton type="button">Get Started</button>`,
})
export class ExampleComponent {}
```

## License & Acknowledgments

MIT License. See [ACKNOWLEDGMENT.md](https://github.com/Buddhilive/angular.lk/blob/main/ACKNOWLEDGMENT.md) for credits—especially the [shadcn/ui](https://ui.shadcn.com) project for design and architecture inspiration.
