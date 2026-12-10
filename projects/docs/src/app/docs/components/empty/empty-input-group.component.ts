import { Component } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import {
  LkEmpty,
  LkEmptyContent,
  LkEmptyDescription,
  LkEmptyHeader,
  LkEmptyTitle,
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkKbd,
} from 'lk';

@Component({
  selector: 'app-empty-input-group',
  imports: [
    LkEmpty,
    LkEmptyContent,
    LkEmptyDescription,
    LkEmptyHeader,
    LkEmptyTitle,
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupInput,
    LkKbd,
  ],
  template: `
    <lk-empty>
      <lk-empty-header>
        <lk-empty-title>404 - Not Found</lk-empty-title>
        <lk-empty-description>
          The page you're looking for doesn't exist. Try searching for what you need below.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <lk-input-group class="sm:w-3/4">
          <input
            lkInputGroupInput
            type="search"
            placeholder="Try searching for pages..."
            aria-label="Search pages"
          />
          <lk-input-group-addon align="inline-start">
            <lk-icon [icon]="searchIcon" size="sm" />
          </lk-input-group-addon>
          <lk-input-group-addon align="inline-end">
            <kbd lkKbd>/</kbd>
          </lk-input-group-addon>
        </lk-input-group>
        <lk-empty-description>
          Need help? <a href="#support">Contact support</a>
        </lk-empty-description>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class EmptyInputGroupComponent {
  protected readonly searchIcon = LucideSearch;
}
