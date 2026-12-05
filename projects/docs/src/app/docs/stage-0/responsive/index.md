---
keyword: ResponsivePage
---

`MobileService` and `injectIsMobile()` provide SSR-safe, signal-based viewport detection using `window.matchMedia` with automatic `DestroyRef` listener cleanup.

## Live Demo

{{ NgDocActions.demo("ResponsiveDemoComponent") }}

## Usage

```ts
import { Component, inject } from '@angular/core';
import { MobileService, injectIsMobile } from 'lk';

@Component({
  selector: 'app-shell',
  template: `
    @if (isMobile()) {
      <p>Mobile layout</p>
    } @else {
      <p>Desktop layout</p>
    }
  `,
})
export class ShellComponent {
  protected readonly mobileService = inject(MobileService);
  protected readonly isMobile = injectIsMobile();
}
```
