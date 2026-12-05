import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkDropdownMenuContent,
  LkDropdownMenuLabel,
  LkDropdownMenuRadioGroup,
  LkDropdownMenuRadioItem,
  LkDropdownMenuSeparator,
  LkDropdownMenuTrigger,
} from 'lk';

@Component({
  selector: 'app-dropdown-menu-radio-group',
  imports: [
    LkButton,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuLabel,
    LkDropdownMenuSeparator,
    LkDropdownMenuRadioGroup,
    LkDropdownMenuRadioItem,
  ],
  template: `
    <button lkButton variant="outline" type="button" [lkDropdownMenuTrigger]="menu">Open</button>
    <ng-template #menu>
      <lk-dropdown-menu-content class="w-56">
        <lk-dropdown-menu-label>Panel Position</lk-dropdown-menu-label>
        <lk-dropdown-menu-separator />
        <lk-dropdown-menu-radio-group [(value)]="position">
          <button type="button" lkDropdownMenuRadioItem value="top">Top</button>
          <button type="button" lkDropdownMenuRadioItem value="bottom">Bottom</button>
          <button type="button" lkDropdownMenuRadioItem value="right">Right</button>
        </lk-dropdown-menu-radio-group>
      </lk-dropdown-menu-content>
    </ng-template>
  `,
})
export class DropdownMenuRadioGroupComponent {
  readonly position = signal('bottom');
}
