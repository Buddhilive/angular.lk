import { Component } from '@angular/core';

@Component({
  selector: 'app-typography-inline-code',
  template: `
    <code class="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">
      &#64;angular/cdk/dialog
    </code>
  `,
})
export class TypographyInlineCodeComponent {}
