import { Component } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import { LkButton, LkButtonGroup, LkIcon, LkInput } from 'lk';

@Component({
  selector: 'app-button-group-input',
  imports: [LkButton, LkButtonGroup, LkIcon, LkInput],
  template: `
    <lk-button-group>
      <input lkInput type="search" placeholder="Search..." aria-label="Search" />
      <button lkButton type="button" variant="outline" aria-label="Search">
        <lk-icon [icon]="searchIcon" size="sm" />
      </button>
    </lk-button-group>
  `,
})
export class ButtonGroupInputComponent {
  protected readonly searchIcon = LucideSearch;
}
