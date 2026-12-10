import { Component } from '@angular/core';
import { LucideCircleExclamationPoint, LucideTerminal } from '@lucide/angular';
import { LkAlert, LkAlertDescription, LkAlertTitle, LkIcon } from 'lk';

@Component({
  selector: 'app-alert-demo',
  imports: [LkAlert, LkAlertTitle, LkAlertDescription, LkIcon],
  template: `
    <div class="space-y-4 rounded-lg border border-border bg-card p-6">
      <lk-alert>
        <lk-icon [icon]="TerminalIcon" />
        <lk-alert-title>Heads up!</lk-alert-title>
        <lk-alert-description>
          You can add components to your Angular app using the CLI.
        </lk-alert-description>
      </lk-alert>

      <lk-alert variant="destructive">
        <lk-icon [icon]="AlertIcon" />
        <lk-alert-title>Error</lk-alert-title>
        <lk-alert-description>
          Your session has expired. Please sign in again.
        </lk-alert-description>
      </lk-alert>
    </div>
  `,
})
export class AlertDemoComponent {
  protected readonly TerminalIcon = LucideTerminal;
  protected readonly AlertIcon = LucideCircleExclamationPoint;
}
