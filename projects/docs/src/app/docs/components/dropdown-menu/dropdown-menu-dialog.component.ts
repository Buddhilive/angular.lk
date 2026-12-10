import { Component, signal } from '@angular/core';
import { LucideEllipsis } from '@lucide/angular';
import {
  LkButton,
  LkDialog,
  LkDialogClose,
  LkDialogContent,
  LkDialogDescription,
  LkDialogFooter,
  LkDialogHeader,
  LkDialogTitle,
  LkDropdownMenuContent,
  LkDropdownMenuGroup,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuTrigger,
  LkField,
  LkFieldGroup,
  LkFieldLabel,
  LkIcon,
  LkInput,
  LkLabel,
  LkTextarea,
} from 'lk';

@Component({
  selector: 'app-dropdown-menu-dialog',
  imports: [
    LkButton,
    LkIcon,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuLabel,
    LkDropdownMenuGroup,
    LkDropdownMenuItem,
    LkDialog,
    LkDialogContent,
    LkDialogHeader,
    LkDialogTitle,
    LkDialogDescription,
    LkDialogFooter,
    LkDialogClose,
    LkFieldGroup,
    LkField,
    LkFieldLabel,
    LkInput,
    LkLabel,
    LkTextarea,
  ],
  template: `
    <button
      lkButton
      variant="outline"
      size="icon-sm"
      type="button"
      aria-label="Open menu"
      [lkDropdownMenuTrigger]="menu"
    >
      <lk-icon [icon]="MoreHorizontal" />
    </button>
    <ng-template #menu>
      <lk-dropdown-menu-content class="w-40">
        <lk-dropdown-menu-label>File Actions</lk-dropdown-menu-label>
        <lk-dropdown-menu-group>
          <button type="button" lkDropdownMenuItem (click)="showNewDialog.set(true)">
            New File...
          </button>
          <button type="button" lkDropdownMenuItem (click)="showShareDialog.set(true)">
            Share...
          </button>
          <button type="button" lkDropdownMenuItem disabled>Download</button>
        </lk-dropdown-menu-group>
      </lk-dropdown-menu-content>
    </ng-template>

    <lk-dialog [(open)]="showNewDialog">
      <lk-dialog-content class="sm:max-w-[425px]">
        <lk-dialog-header>
          <lk-dialog-title>Create New File</lk-dialog-title>
          <lk-dialog-description>
            Provide a name for your new file. Click create when you're done.
          </lk-dialog-description>
        </lk-dialog-header>
        <lk-field-group class="pb-3">
          <lk-field>
            <label lkFieldLabel for="filename">File Name</label>
            <input lkInput id="filename" name="filename" placeholder="document.txt" />
          </lk-field>
        </lk-field-group>
        <lk-dialog-footer>
          <button lkButton variant="outline" type="button" lkDialogClose>Cancel</button>
          <button lkButton type="button" lkDialogClose>Create</button>
        </lk-dialog-footer>
      </lk-dialog-content>
    </lk-dialog>

    <lk-dialog [(open)]="showShareDialog">
      <lk-dialog-content class="sm:max-w-[425px]">
        <lk-dialog-header>
          <lk-dialog-title>Share File</lk-dialog-title>
          <lk-dialog-description>
            Anyone with the link will be able to view this file.
          </lk-dialog-description>
        </lk-dialog-header>
        <lk-field-group class="py-3">
          <lk-field>
            <label lkLabel for="email">Email Address</label>
            <input
              lkInput
              id="email"
              name="email"
              type="email"
              placeholder="shadcn@vercel.com"
              autocomplete="off"
            />
          </lk-field>
          <lk-field>
            <label lkFieldLabel for="message">Message (Optional)</label>
            <textarea lkTextarea id="message" name="message" placeholder="Check out this file"></textarea>
          </lk-field>
        </lk-field-group>
        <lk-dialog-footer>
          <button lkButton variant="outline" type="button" lkDialogClose>Cancel</button>
          <button lkButton type="button" lkDialogClose>Send Invite</button>
        </lk-dialog-footer>
      </lk-dialog-content>
    </lk-dialog>
  `,
})
export class DropdownMenuDialogComponent {
  protected readonly MoreHorizontal = LucideEllipsis;
  readonly showNewDialog = signal(false);
  readonly showShareDialog = signal(false);
}
