import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkCommand,
  LkCommandDialog,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
  LkCommandSeparator,
  LkCommandShortcut,
} from 'lk';

@Component({
  selector: 'app-command-demo',
  imports: [
    LkButton,
    LkCommand,
    LkCommandDialog,
    LkCommandInput,
    LkCommandList,
    LkCommandEmpty,
    LkCommandGroup,
    LkCommandItem,
    LkCommandSeparator,
    LkCommandShortcut,
  ],
  template: `
    <div class="space-y-4">
      <div class="flex items-center gap-3">
        <button lkButton variant="outline" (click)="open.set(true)">Open Command Palette (⌘K)</button>
        @if (lastSelected()) {
          <span class="text-sm text-muted-foreground">Selected: {{ lastSelected() }}</span>
        }
      </div>

      <lk-command class="max-w-md rounded-lg border border-border shadow-md">
        <lk-command-input placeholder="Type a command or search..." />
        <lk-command-list>
          <lk-command-empty>No results found.</lk-command-empty>
          <lk-command-group heading="Suggestions">
            <lk-command-item value="calendar" (select)="lastSelected.set($event)">
              Calendar
            </lk-command-item>
            <lk-command-item value="search-emoji" (select)="lastSelected.set($event)">
              Search Emoji
            </lk-command-item>
          </lk-command-group>
          <lk-command-separator />
          <lk-command-group heading="Settings">
            <lk-command-item value="profile" (select)="lastSelected.set($event)">
              Profile
              <lk-command-shortcut>⌘P</lk-command-shortcut>
            </lk-command-item>
            <lk-command-item value="billing" (select)="lastSelected.set($event)">
              Billing
              <lk-command-shortcut>⌘B</lk-command-shortcut>
            </lk-command-item>
          </lk-command-group>
        </lk-command-list>
      </lk-command>

      <lk-command-dialog [(open)]="open">
        <lk-command-input placeholder="Type a command or search..." />
        <lk-command-list>
          <lk-command-empty>No results found.</lk-command-empty>
          <lk-command-group heading="Quick Actions">
            <lk-command-item value="new-file" (select)="onDialogSelect($event)">
              New File
              <lk-command-shortcut>⌘N</lk-command-shortcut>
            </lk-command-item>
            <lk-command-item value="settings" (select)="onDialogSelect($event)">
              Settings
              <lk-command-shortcut>⌘,</lk-command-shortcut>
            </lk-command-item>
          </lk-command-group>
        </lk-command-list>
      </lk-command-dialog>
    </div>
  `,
})
export class CommandDemoComponent {
  protected readonly open = signal(false);
  protected readonly lastSelected = signal<string>('');

  protected onDialogSelect(value: string): void {
    this.lastSelected.set(value);
    this.open.set(false);
  }
}
