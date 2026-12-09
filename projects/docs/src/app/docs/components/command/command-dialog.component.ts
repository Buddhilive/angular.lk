import { Component, signal } from '@angular/core';
import {
  LucideCalculator,
  LucideCalendar,
  LucideCreditCard,
  LucideFaceSlightlySmiling,
  LucideSettings,
  LucideUser,
} from '@lucide/angular';
import {
  LkButton,
  LkCommandDialog,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
  LkCommandSeparator,
  LkCommandShortcut,
  LkIcon,
  LkKbd,
} from 'lk';

@Component({
  selector: 'app-command-dialog',
  imports: [
    LkButton,
    LkCommandDialog,
    LkCommandEmpty,
    LkCommandGroup,
    LkCommandInput,
    LkCommandItem,
    LkCommandList,
    LkCommandSeparator,
    LkCommandShortcut,
    LkIcon,
    LkKbd,
  ],
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  template: `
    <div class="flex items-center gap-4">
      <p class="text-sm text-muted-foreground">
        Press <kbd lkKbd>⌘J</kbd> or
      </p>
      <button lkButton variant="outline" size="sm" type="button" (click)="open.set(true)">
        Open Dialog
      </button>
    </div>
    <lk-command-dialog [(open)]="open">
      <lk-command-input placeholder="Type a command or search..." />
      <lk-command-list>
        <lk-command-empty>No results found.</lk-command-empty>
        <lk-command-group heading="Suggestions">
          <lk-command-item value="calendar" (select)="open.set(false)">
            <lk-icon [icon]="calendarIcon" size="sm" />
            <span>Calendar</span>
          </lk-command-item>
          <lk-command-item value="search-emoji" (select)="open.set(false)">
            <lk-icon [icon]="smileIcon" size="sm" />
            <span>Search Emoji</span>
          </lk-command-item>
          <lk-command-item value="calculator" (select)="open.set(false)">
            <lk-icon [icon]="calculatorIcon" size="sm" />
            <span>Calculator</span>
          </lk-command-item>
        </lk-command-group>
        <lk-command-separator />
        <lk-command-group heading="Settings">
          <lk-command-item value="profile" (select)="open.set(false)">
            <lk-icon [icon]="userIcon" size="sm" />
            <span>Profile</span>
            <lk-command-shortcut>⌘P</lk-command-shortcut>
          </lk-command-item>
          <lk-command-item value="billing" (select)="open.set(false)">
            <lk-icon [icon]="creditCardIcon" size="sm" />
            <span>Billing</span>
            <lk-command-shortcut>⌘B</lk-command-shortcut>
          </lk-command-item>
          <lk-command-item value="settings" (select)="open.set(false)">
            <lk-icon [icon]="settingsIcon" size="sm" />
            <span>Settings</span>
            <lk-command-shortcut>⌘S</lk-command-shortcut>
          </lk-command-item>
        </lk-command-group>
      </lk-command-list>
    </lk-command-dialog>
  `,
})
export class CommandDialogComponent {
  protected readonly open = signal(false);
  protected readonly calendarIcon = LucideCalendar;
  protected readonly smileIcon = LucideFaceSlightlySmiling;
  protected readonly calculatorIcon = LucideCalculator;
  protected readonly userIcon = LucideUser;
  protected readonly creditCardIcon = LucideCreditCard;
  protected readonly settingsIcon = LucideSettings;

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'j' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      this.open.update((prev) => !prev);
    }
  }
}
