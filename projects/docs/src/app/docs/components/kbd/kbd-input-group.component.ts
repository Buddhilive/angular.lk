import { Component } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkKbd,
} from 'lk';

@Component({
  selector: 'app-kbd-input-group',
  imports: [LkIcon, LkInputGroup, LkInputGroupAddon, LkInputGroupInput, LkKbd],
  template: `
    <div class="flex w-full max-w-xs flex-col gap-6">
      <lk-input-group>
        <input lkInputGroupInput type="search" placeholder="Search..." aria-label="Search" />
        <lk-input-group-addon align="inline-start">
          <lk-icon [icon]="searchIcon" size="sm" />
        </lk-input-group-addon>
        <lk-input-group-addon align="inline-end">
          <kbd lkKbd>⌘</kbd>
          <kbd lkKbd>K</kbd>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class KbdInputGroupComponent {
  protected readonly searchIcon = LucideSearch;
}
