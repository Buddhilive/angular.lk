---
keyword: ThemingPage
---

`lk` ships CSS-first `oklch` design tokens (`tokens.css`), all 24 Shadcn v4 color themes (`themes.css`), and all 8 style presets (`presets.css`) mapped to Tailwind v4 via `@theme inline`, paired with the signal-based `ThemeService`.

## Live Interactive Switcher

{{ NgDocActions.demo("ThemeSwitcherDemoComponent") }}

## Mode Toggle

{{ NgDocActions.demo("ModeToggleComponent") }}

## Setup

Import `lk/styles/index.css` in your global stylesheet and configure `provideLkTheme()` in `app.config.ts`:

```ts
import { ApplicationConfig } from '@angular/core';
import { provideLkTheme } from 'lk';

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
