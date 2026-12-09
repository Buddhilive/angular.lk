import { Component } from '@angular/core';
import { LucideChevronDown, LucideEllipsis } from '@lucide/angular';
import {
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
} from 'lk';

@Component({
  selector: 'app-input-group-dropdown',
  imports: [
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
  ],
  template: `
    <div class="grid w-full max-w-sm gap-4">
      <lk-input-group>
        <input lkInputGroupInput type="text" placeholder="Enter file name" aria-label="File name" />
        <lk-input-group-addon align="inline-end">
          <button
            lkInputGroupButton
            type="button"
            variant="ghost"
            aria-label="More"
            size="icon-xs"
            [lkDropdownMenuTrigger]="fileMenu"
          >
            <lk-icon [icon]="moreIcon" size="sm" />
          </button>
          <ng-template #fileMenu>
            <lk-dropdown-menu-content>
              <button type="button" lkDropdownMenuItem>Settings</button>
              <button type="button" lkDropdownMenuItem>Copy path</button>
              <button type="button" lkDropdownMenuItem>Open location</button>
            </lk-dropdown-menu-content>
          </ng-template>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group class="[--radius:1rem]">
        <input lkInputGroupInput type="search" placeholder="Enter search query" aria-label="Search query" />
        <lk-input-group-addon align="inline-end">
          <button
            lkInputGroupButton
            type="button"
            variant="ghost"
            class="pr-1.5! text-xs"
            [lkDropdownMenuTrigger]="searchMenu"
          >
            Search In... <lk-icon [icon]="chevronDownIcon" class="size-3" />
          </button>
          <ng-template #searchMenu>
            <lk-dropdown-menu-content class="[--radius:0.95rem]">
              <button type="button" lkDropdownMenuItem>Documentation</button>
              <button type="button" lkDropdownMenuItem>Blog Posts</button>
              <button type="button" lkDropdownMenuItem>Changelog</button>
            </lk-dropdown-menu-content>
          </ng-template>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupDropdownComponent {
  protected readonly moreIcon = LucideEllipsis;
  protected readonly chevronDownIcon = LucideChevronDown;
}
