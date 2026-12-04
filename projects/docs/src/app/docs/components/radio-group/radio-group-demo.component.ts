import { Component, signal } from '@angular/core';
import { LkLabel, LkRadioGroup, LkRadioGroupItem } from 'lk';

@Component({
  selector: 'app-radio-group-demo',
  imports: [LkRadioGroup, LkRadioGroupItem, LkLabel],
  template: `
    <div class="space-y-4 rounded-lg border border-border bg-card p-6">
      <lk-radio-group [(value)]="plan" aria-label="Notification density">
        <div class="flex items-center gap-2">
          <lk-radio-group-item id="r1" value="default" />
          <label lkLabel for="r1">Default</label>
        </div>
        <div class="flex items-center gap-2">
          <lk-radio-group-item id="r2" value="comfortable" />
          <label lkLabel for="r2">Comfortable</label>
        </div>
        <div class="flex items-center gap-2">
          <lk-radio-group-item id="r3" value="compact" />
          <label lkLabel for="r3">Compact</label>
        </div>
      </lk-radio-group>
      <p class="text-xs text-muted-foreground">Selected: {{ plan() }}</p>
    </div>
  `,
})
export class RadioGroupDemoComponent {
  readonly plan = signal<string | null>('comfortable');
}
