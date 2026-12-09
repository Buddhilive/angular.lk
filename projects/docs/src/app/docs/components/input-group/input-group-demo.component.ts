import { Component } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
  LkInputGroupText,
} from 'lk';

@Component({
  selector: 'app-input-group-demo',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
    LkInputGroupText,
  ],
  template: `
    <div class="grid max-w-sm gap-4 rounded-lg border border-border bg-card p-6">
      <lk-input-group>
        <lk-input-group-addon align="inline-start">
          <lk-icon [icon]="searchIcon" size="sm" />
        </lk-input-group-addon>
        <input lkInputGroupInput type="search" placeholder="Search components..." aria-label="Search" />
        <lk-input-group-addon align="inline-end">
          <button lkInputGroupButton type="button">Go</button>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <lk-input-group-addon align="inline-start">
          <span lkInputGroupText>https://</span>
        </lk-input-group-addon>
        <input lkInputGroupInput type="text" placeholder="angular.lk" aria-label="Website URL" />
      </lk-input-group>
    </div>
  `,
})
export class InputGroupDemoComponent {
  protected readonly searchIcon = LucideSearch;
}
