import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { LkInput, LkLabel } from 'lk';

@Component({
  selector: 'app-input-demo',
  imports: [LkInput, LkLabel, FormField],
  template: `
    <div class="grid max-w-sm gap-4 rounded-lg border border-border bg-card p-6">
      <div class="grid gap-2">
        <label lkLabel for="demo-email">Email</label>
        <input lkInput id="demo-email" type="email" placeholder="you@example.com" [formField]="sf.email" />
        <p class="text-xs text-muted-foreground">Value: {{ model().email || '(empty)' }}</p>
      </div>
      <div class="grid gap-2">
        <label lkLabel for="demo-disabled">Disabled</label>
        <input lkInput id="demo-disabled" type="text" value="Read only" disabled />
      </div>
    </div>
  `,
})
export class InputDemoComponent {
  readonly model = signal({ email: '' });
  readonly sf = form(this.model);
}
