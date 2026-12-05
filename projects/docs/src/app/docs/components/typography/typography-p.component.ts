import { Component } from '@angular/core';

@Component({
  selector: 'app-typography-p',
  template: `
    <p class="leading-7 [&:not(:first-child)]:mt-6">
      The king, seeing how much happier his subjects were, realized the error of
      his ways and repealed the joke tax.
    </p>
  `,
})
export class TypographyPComponent {}
