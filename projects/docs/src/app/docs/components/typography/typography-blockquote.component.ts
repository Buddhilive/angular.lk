import { Component } from '@angular/core';

@Component({
  selector: 'app-typography-blockquote',
  template: `
    <blockquote class="mt-6 border-l-2 border-border pl-6 italic">
      "After all," he said, "everyone enjoys a good joke, so it's only fair
      that they should pay for the privilege."
    </blockquote>
  `,
})
export class TypographyBlockquoteComponent {}
