import { Component, inject } from '@angular/core';
import { LucideLaptop, LucideMoon, LucideSun } from '@lucide/angular';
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
    <div class="flex items-center gap-3 rounded-lg border border-border bg-card p-6">
      <button
        lkButton
        type="button"
        variant="outline"
        size="icon"
        [lkDropdownMenuTrigger]="modeMenu"
        aria-label="Toggle color mode"
      >
        <lk-icon [icon]="themeService.resolvedMode() === 'dark' ? moonIcon : sunIcon" size="sm" />
      </button>

      <ng-template #modeMenu>
        <lk-dropdown-menu-content class="w-36">
          <button lkDropdownMenuItem type="button" (triggered)="themeService.setMode('light')">
            <lk-icon [icon]="sunIcon" size="sm" />
            <span>Light</span>
          </button>
          <button lkDropdownMenuItem type="button" (triggered)="themeService.setMode('dark')">
            <lk-icon [icon]="moonIcon" size="sm" />
            <span>Dark</span>
          </button>
          <button lkDropdownMenuItem type="button" (triggered)="themeService.setMode('system')">
            <lk-icon [icon]="laptopIcon" size="sm" />
            <span>System</span>
          </button>
        </lk-dropdown-menu-content>
      </ng-template>

      <span class="text-sm text-muted-foreground">
        Active mode:
        <strong class="font-medium text-foreground">{{ themeService.mode() }}</strong>
        (resolved: {{ themeService.resolvedMode() }})
      </span>
    </div>
  `,
})
export class ModeToggleComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly sunIcon = LucideSun;
  protected readonly moonIcon = LucideMoon;
  protected readonly laptopIcon = LucideLaptop;
}
