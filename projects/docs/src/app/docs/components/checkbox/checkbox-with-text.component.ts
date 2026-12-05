import { Component } from '@angular/core';
import { LkCheckbox, LkLabel } from 'lk';

@Component({
  selector: 'app-checkbox-with-text',
  imports: [LkCheckbox, LkLabel],
  template: `
    <div class="flex items-start gap-2">
      <lk-checkbox id="checkbox-text-terms" />
      <div class="grid gap-1.5 leading-none">
        <label lkLabel for="checkbox-text-terms">Accept terms and conditions</label>
        <p class="text-sm text-muted-foreground">
          You agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  `,
})
export class CheckboxWithTextComponent {}
