import { Component, signal } from '@angular/core';
import { LkCheckbox, LkLabel } from 'lk';

@Component({
  selector: 'app-checkbox-demo',
  imports: [LkCheckbox, LkLabel],
  template: `
    <div class="space-y-4 rounded-lg border border-border bg-card p-6">
      <div class="flex items-center gap-2">
        <lk-checkbox id="terms" [(checked)]="terms" />
        <label lkLabel for="terms">Accept terms and conditions</label>
      </div>
      <div class="flex items-center gap-2">
        <lk-checkbox id="mixed" [(checked)]="mixedChecked" [(indeterminate)]="indeterminate" />
        <label lkLabel for="mixed">Indeterminate parent option</label>
      </div>
    </div>
  `,
})
export class CheckboxDemoComponent {
  readonly terms = signal(true);
  readonly mixedChecked = signal(false);
  readonly indeterminate = signal(true);
}
