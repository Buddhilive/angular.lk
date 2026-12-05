import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkDialog,
  LkDialogClose,
  LkDialogContent,
  LkDialogDescription,
  LkDialogFooter,
  LkDialogHeader,
  LkDialogTitle,
  LkDialogTrigger,
} from 'lk';

@Component({
  selector: 'app-dialog-demo',
  imports: [
    LkButton,
    LkDialog,
    LkDialogTrigger,
    LkDialogContent,
    LkDialogHeader,
    LkDialogTitle,
    LkDialogDescription,
    LkDialogFooter,
    LkDialogClose,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-dialog [(open)]="open">
        <button lkButton variant="outline" type="button" lkDialogTrigger>Edit Profile</button>
        <lk-dialog-content>
          <lk-dialog-header>
            <lk-dialog-title>Edit profile</lk-dialog-title>
            <lk-dialog-description>
              Make changes to your profile here. Click save when you are done.
            </lk-dialog-description>
          </lk-dialog-header>
          <lk-dialog-footer>
            <button lkButton variant="outline" type="button" lkDialogClose>Cancel</button>
            <button lkButton type="button" lkDialogClose>Save changes</button>
          </lk-dialog-footer>
        </lk-dialog-content>
      </lk-dialog>
    </div>
  `,
})
export class DialogDemoComponent {
  readonly open = signal(false);
}
