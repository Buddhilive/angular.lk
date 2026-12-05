import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkDropdownMenuCheckboxItem,
  LkDropdownMenuContent,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
  LkDropdownMenuTrigger,
} from 'lk';

@Component({
  selector: 'app-dropdown-menu-checkboxes',
  imports: [
    LkButton,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuLabel,
    LkDropdownMenuSeparator,
    LkDropdownMenuCheckboxItem,
  ],
  template: `
    <button lkButton variant="outline" type="button" [lkDropdownMenuTrigger]="menu">Open</button>
    <ng-template #menu>
      <lk-dropdown-menu-content class="w-56">
        <lk-dropdown-menu-label>Appearance</lk-dropdown-menu-label>
        <lk-dropdown-menu-separator />
        <button type="button" lkDropdownMenuCheckboxItem [(checked)]="showStatusBar">
          Status Bar
        </button>
        <button type="button" lkDropdownMenuCheckboxItem [(checked)]="showActivityBar" disabled>
          Activity Bar
        </button>
        <button type="button" lkDropdownMenuCheckboxItem [(checked)]="showPanel">
          Panel
        </button>
      </lk-dropdown-menu-content>
    </ng-template>
  `,
})
export class DropdownMenuCheckboxesComponent {
  readonly showStatusBar = signal(true);
  readonly showActivityBar = signal(false);
  readonly showPanel = signal(false);
}
