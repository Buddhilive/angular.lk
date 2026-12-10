import { Component } from '@angular/core';
import { LucideCheck } from '@lucide/angular';
import { LkBadge, LkIcon } from 'lk';

@Component({
  selector: 'app-badge-demo',
  imports: [LkBadge, LkIcon],
  template: `
    <div class="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-6">
      <lk-badge>Default</lk-badge>
      <lk-badge variant="secondary">Secondary</lk-badge>
      <lk-badge variant="destructive">Destructive</lk-badge>
      <lk-badge variant="outline">Outline</lk-badge>
      <lk-badge variant="ghost">Ghost</lk-badge>
      <a lkBadge href="#badge-link" variant="link">Link Badge</a>
      <lk-badge variant="secondary">
        <lk-icon [icon]="checkIcon" size="xs" />
        Verified
      </lk-badge>
    </div>
  `,
})
export class BadgeDemoComponent {
  protected readonly checkIcon = LucideCheck;
}
