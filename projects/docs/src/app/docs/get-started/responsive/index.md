---
keyword: ResponsivePage
---

`MobileService` and `injectIsMobile()` provide SSR-safe, signal-based viewport breakpoint detection (defaulting to `< 768px`) with automatic `DestroyRef` listener cleanup.

## Live Viewport Signals

{{ NgDocActions.demo("ResponsiveDemoComponent") }}

## Usage

```ts
import { Component } from '@angular/core';
import { injectIsMobile } from '@buddhilive/lk';

@Component({
  selector: 'app-adaptive-panel',
  template: `
    @if (isMobile()) {
      <p>Compact mobile layout</p>
    } @else {
      <p>Expanded desktop layout</p>
    }
  `,
})
export class AdaptivePanelComponent {
  readonly isMobile = injectIsMobile(); // defaults to MOBILE_BREAKPOINT (768px)
}
```
