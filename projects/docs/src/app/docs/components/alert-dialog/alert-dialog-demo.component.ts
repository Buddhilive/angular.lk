import { Component, signal } from '@angular/core';
import {
  LkAlertDialog,
  LkAlertDialogAction,
  LkAlertDialogCancel,
  LkAlertDialogContent,
  LkAlertDialogDescription,
  LkAlertDialogFooter,
  LkAlertDialogHeader,
  LkAlertDialogTitle,
  LkAlertDialogTrigger,
  LkButton,
} from 'lk';

@Component({
  selector: 'app-alert-dialog-demo',
  imports: [
    LkButton,
    LkAlertDialog,
    LkAlertDialogTrigger,
    LkAlertDialogContent,
    LkAlertDialogHeader,
    LkAlertDialogTitle,
    LkAlertDialogDescription,
    LkAlertDialogFooter,
    LkAlertDialogAction,
    LkAlertDialogCancel,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-alert-dialog [(open)]="open">
        <button lkButton variant="outline" type="button" lkAlertDialogTrigger>
          Delete Account
        </button>
        <lk-alert-dialog-content>
          <lk-alert-dialog-header>
            <lk-alert-dialog-title>Are you absolutely sure?</lk-alert-dialog-title>
            <lk-alert-dialog-description>
              This action cannot be undone. This will permanently delete your account.
            </lk-alert-dialog-description>
          </lk-alert-dialog-header>
          <lk-alert-dialog-footer>
            <button type="button" lkAlertDialogCancel>Cancel</button>
            <button type="button" lkAlertDialogAction variant="destructive">Continue</button>
          </lk-alert-dialog-footer>
        </lk-alert-dialog-content>
      </lk-alert-dialog>
    </div>
  `,
})
export class AlertDialogDemoComponent {
  readonly open = signal(false);
}
