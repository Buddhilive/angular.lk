import { Component, signal } from '@angular/core';
import { LkLabel, LkSwitch } from 'lk';

@Component({
  selector: 'app-switch-demo',
  imports: [LkSwitch, LkLabel],
  template: `
    <div class="space-y-4 rounded-lg border border-border bg-card p-6">
      <div class="flex items-center gap-3">
        <lk-switch id="airplane-mode" [(checked)]="airplane" />
        <label lkLabel for="airplane-mode">Airplane Mode ({{ airplane() ? 'On' : 'Off' }})</label>
      </div>
      <div class="flex items-center gap-3">
        <lk-switch id="compact-switch" size="sm" [(checked)]="compact" />
        <label lkLabel for="compact-switch">Compact Switch</label>
      </div>
    </div>
  `,
})
export class SwitchDemoComponent {
  readonly airplane = signal(false);
  readonly compact = signal(true);
}
