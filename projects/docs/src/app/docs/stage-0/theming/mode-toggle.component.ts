import { Component, inject } from '@angular/core';
import { Moon, Sun } from 'lucide-angular';
import {
  LkButton,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  ThemeService,
} from 'lk';

@Component({
  selector: 'app-mode-toggle',
  imports: [
    LkButton,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
  ],
  template: `
    <button
      lkButton
      variant="outline"
      size="icon"
      type="button"
      aria-label="Toggle theme"
      [lkDropdownMenuTrigger]="menu"
      class="relative"
    >
      <lk-icon
        [icon]="sunIcon"
        size="sm"
        class="scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
      />
      <lk-icon
        [icon]="moonIcon"
        size="sm"
        class="absolute scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
      />
      <span class="sr-only">Toggle theme</span>
    </button>
    <ng-template #menu>
      <lk-dropdown-menu-content>
        <button type="button" lkDropdownMenuItem (click)="themeService.setMode('light')">
          Light
        </button>
        <button type="button" lkDropdownMenuItem (click)="themeService.setMode('dark')">
          Dark
        </button>
        <button type="button" lkDropdownMenuItem (click)="themeService.setMode('system')">
          System
        </button>
      </lk-dropdown-menu-content>
    </ng-template>
  `,
})
export class ModeToggleComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly sunIcon = Sun;
  protected readonly moonIcon = Moon;
}
