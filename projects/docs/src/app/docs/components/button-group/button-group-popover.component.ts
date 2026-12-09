import { Component, signal } from '@angular/core';
import { LucideBot, LucideChevronDown } from '@lucide/angular';
import {
  LkButton,
  LkButtonGroup,
  LkIcon,
  LkPopover,
  LkPopoverContent,
  LkPopoverTrigger,
  LkSeparator,
  LkTextarea,
} from 'lk';

@Component({
  selector: 'app-button-group-popover',
  imports: [
    LkButton,
    LkButtonGroup,
    LkIcon,
    LkPopover,
    LkPopoverContent,
    LkPopoverTrigger,
    LkSeparator,
    LkTextarea,
  ],
  template: `
    <lk-button-group>
      <button lkButton type="button" variant="outline">
        <lk-icon [icon]="botIcon" size="sm" />
        Copilot
      </button>
      <lk-popover [(open)]="open">
        <button
          lkButton
          type="button"
          variant="outline"
          size="icon"
          aria-label="Open Popover"
          lkPopoverTrigger
        >
          <lk-icon [icon]="chevronDownIcon" size="sm" />
        </button>
        <lk-popover-content align="end" class="rounded-xl p-0 text-sm">
          <div class="px-4 py-3">
            <div class="text-sm font-medium">Agent Tasks</div>
          </div>
          <lk-separator />
          <div class="p-4 text-sm *:[p:not(:last-child)]:mb-2">
            <textarea
              lkTextarea
              placeholder="Describe your task in natural language."
              aria-label="Describe your task"
              class="mb-4 resize-none"
            ></textarea>
            <p class="font-medium">Start a new task with Copilot</p>
            <p class="text-muted-foreground">
              Describe your task in natural language. Copilot will work in the background and open a
              pull request for your review.
            </p>
          </div>
        </lk-popover-content>
      </lk-popover>
    </lk-button-group>
  `,
})
export class ButtonGroupPopoverComponent {
  protected readonly botIcon = LucideBot;
  protected readonly chevronDownIcon = LucideChevronDown;
  readonly open = signal(false);
}
