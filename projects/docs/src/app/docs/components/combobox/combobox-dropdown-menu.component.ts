import { Component, signal } from '@angular/core';
import { LucideEllipsis } from '@lucide/angular';
import {
  LkButton,
  LkCommand,
  LkCommandEmpty,
  LkCommandGroup,
  LkCommandInput,
  LkCommandItem,
  LkCommandList,
  LkDropdownMenuContent,
  LkDropdownMenuGroup,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
  LkDropdownMenuShortcut,
  LkDropdownMenuSubContent,
  LkDropdownMenuSubTrigger,
  LkDropdownMenuTrigger,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-combobox-dropdown-menu',
  imports: [
    LkButton,
    LkCommand,
    LkCommandEmpty,
    LkCommandGroup,
    LkCommandInput,
    LkCommandItem,
    LkCommandList,
    LkDropdownMenuContent,
    LkDropdownMenuGroup,
    LkDropdownMenuItem,
    LkDropdownMenuLabel,
    LkDropdownMenuSeparator,
    LkDropdownMenuShortcut,
    LkDropdownMenuSubContent,
    LkDropdownMenuSubTrigger,
    LkDropdownMenuTrigger,
    LkIcon,
  ],
  template: `
    <div
      class="flex w-full flex-col items-start justify-between rounded-md border border-border px-4 py-3 sm:flex-row sm:items-center"
    >
      <p class="text-sm leading-none font-medium">
        <span class="mr-2 rounded-lg bg-primary px-2 py-1 text-xs text-primary-foreground">
          {{ selectedLabel() }}
        </span>
        <span class="text-muted-foreground">Create a new project</span>
      </p>
      <button
        lkButton
        variant="ghost"
        size="sm"
        type="button"
        aria-label="Open actions menu"
        [lkDropdownMenuTrigger]="menu"
      >
        <lk-icon [icon]="moreIcon" size="sm" />
      </button>
      <ng-template #menu>
        <lk-dropdown-menu-content class="w-[200px]">
          <lk-dropdown-menu-label>Actions</lk-dropdown-menu-label>
          <lk-dropdown-menu-group>
            <button type="button" lkDropdownMenuItem>Assign to...</button>
            <button type="button" lkDropdownMenuItem>Set due date...</button>
            <lk-dropdown-menu-separator />
            <button type="button" [lkDropdownMenuSubTrigger]="labelSubmenu">Apply label</button>
            <lk-dropdown-menu-separator />
            <button type="button" lkDropdownMenuItem variant="destructive">
              Delete
              <span lkDropdownMenuShortcut>⌘⌫</span>
            </button>
          </lk-dropdown-menu-group>
        </lk-dropdown-menu-content>
      </ng-template>
      <ng-template #labelSubmenu>
        <lk-dropdown-menu-sub-content class="p-0">
          <lk-command>
            <lk-command-input placeholder="Filter label..." class="h-9" />
            <lk-command-list>
              <lk-command-empty>No label found.</lk-command-empty>
              <lk-command-group>
                @for (item of labels; track item) {
                  <lk-command-item [value]="item" (select)="selectedLabel.set($event)">
                    {{ item }}
                  </lk-command-item>
                }
              </lk-command-group>
            </lk-command-list>
          </lk-command>
        </lk-dropdown-menu-sub-content>
      </ng-template>
    </div>
  `,
})
export class ComboboxDropdownMenuComponent {
  protected readonly moreIcon = LucideEllipsis;
  protected readonly selectedLabel = signal('feature');
  protected readonly labels = [
    'feature',
    'bug',
    'enhancement',
    'documentation',
    'design',
    'question',
    'maintenance',
  ];
}
