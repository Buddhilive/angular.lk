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
  LkInput,
  LkLabel,
} from 'lk';

@Component({
  selector: 'app-dialog-close-button',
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
    LkInput,
    LkLabel,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-dialog [(open)]="open">
        <button lkButton variant="outline" type="button" lkDialogTrigger>Share</button>
        <lk-dialog-content class="sm:max-w-md">
          <lk-dialog-header>
            <lk-dialog-title>Share link</lk-dialog-title>
            <lk-dialog-description>
              Anyone who has this link will be able to view this.
            </lk-dialog-description>
          </lk-dialog-header>
          <div class="flex items-center gap-2">
            <div class="grid flex-1 gap-2">
              <label lkLabel for="link" class="sr-only">Link</label>
              <input
                lkInput
                id="link"
                value="https://ui.shadcn.com/docs/installation"
                readonly
              />
            </div>
          </div>
          <lk-dialog-footer class="sm:justify-start">
            <button lkButton type="button" variant="secondary" lkDialogClose>Close</button>
          </lk-dialog-footer>
        </lk-dialog-content>
      </lk-dialog>
    </div>
  `,
})
export class DialogCloseButtonComponent {
  readonly open = signal(false);
}
