---
keyword: ThemingPage
---

`@buddhilive/lk` ships CSS-first `oklch` design tokens, 24 Shadcn v4 base and accent themes, 8 style presets, and signal-reactive font tokens managed at runtime by `ThemeService`.

## Interactive Theme & Style Switcher

{{ NgDocActions.demo("ThemeSwitcherDemoComponent") }}

## Setup

Import the combined token, theme, and preset stylesheets in your global `styles.css`:

```css
@import "tailwindcss";
@import "@buddhilive/lk/styles/index.css";
```

Register `provideLkTheme()` in your application config:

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

## Mode Toggle

{{ NgDocActions.demo("ModeToggleComponent") }}
