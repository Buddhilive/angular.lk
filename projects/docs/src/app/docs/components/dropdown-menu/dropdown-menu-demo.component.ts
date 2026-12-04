import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkDropdownMenuCheckboxItem,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuLabel,
  LkDropdownMenuSeparator,
  LkDropdownMenuShortcut,
  LkDropdownMenuTrigger,
} from 'lk';

@Component({
  selector: 'app-dropdown-menu-demo',
  imports: [
    LkButton,
    LkDropdownMenuTrigger,
    LkDropdownMenuContent,
    LkDropdownMenuLabel,
    LkDropdownMenuSeparator,
    LkDropdownMenuItem,
    LkDropdownMenuCheckboxItem,
    LkDropdownMenuShortcut,
  ],
  template: `
    <button lkButton variant="outline" [lkDropdownMenuTrigger]="menu">Open Menu</button>
    <ng-template #menu>
      <lk-dropdown-menu-content class="w-56">
        <lk-dropdown-menu-label>My Account</lk-dropdown-menu-label>
        <lk-dropdown-menu-separator />
        <button type="button" lkDropdownMenuItem>
          Profile <span lkDropdownMenuShortcut>⇧⌘P</span>
        </button>
        <button type="button" lkDropdownMenuCheckboxItem [(checked)]="showStatusBar">
          Status Bar
        </button>
        <lk-dropdown-menu-separator />
        <button type="button" lkDropdownMenuItem variant="destructive">Log out</button>
      </lk-dropdown-menu-content>
    </ng-template>
  `,
})
export class DropdownMenuDemoComponent {
  readonly showStatusBar = signal(true);
}
