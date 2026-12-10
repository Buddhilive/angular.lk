import { Component } from '@angular/core';
import { LucideCircleExclamationPoint } from '@lucide/angular';
import { LkAlert, LkAlertDescription, LkAlertTitle, LkIcon } from 'lk';

@Component({
  selector: 'app-alert-destructive',
  imports: [LkAlert, LkAlertTitle, LkAlertDescription, LkIcon],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-alert variant="destructive">
        <lk-icon [icon]="AlertIcon" />
        <lk-alert-title>Error</lk-alert-title>
        <lk-alert-description>
          Your session has expired. Please log in again.
        </lk-alert-description>
      </lk-alert>
    </div>
  `,
})
export class AlertDestructiveComponent {
  protected readonly AlertIcon = LucideCircleExclamationPoint;
}
