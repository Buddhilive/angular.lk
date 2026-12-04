import { Component, inject } from '@angular/core';
import { Monitor, Moon, RotateCcw, Sun } from 'lucide-angular';
import {
  type ColorMode,
  FONT_DEFINITIONS,
  LkIcon,
  STYLE_PRESETS,
  THEMES,
  ThemeService,
} from 'lk';

@Component({
  selector: 'app-theme-switcher-demo',
  imports: [LkIcon],
  template: `
    <div class="space-y-6 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 class="text-base font-semibold">Live Theme &amp; Style Switcher</h3>
          <p class="text-sm text-muted-foreground">
            Active: {{ themeService.theme() }} · {{ themeService.style() }} ·
            {{ themeService.resolvedMode() }}
          </p>
        </div>

        <button
          type="button"
          (click)="themeService.reset()"
          class="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <lk-icon [icon]="resetIcon" size="sm" />
          Reset
        </button>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <span class="mb-2 block text-sm font-medium">Color Mode</span>
          <div class="flex flex-wrap gap-2" role="group" aria-label="Color mode">
            @for (item of modes; track item.value) {
              <button
                type="button"
                (click)="themeService.setMode(item.value)"
                [attr.aria-pressed]="themeService.mode() === item.value"
                [class]="
                  themeService.mode() === item.value
                    ? 'inline-flex min-h-9 items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground'
                    : 'inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent'
                "
              >
                <lk-icon [icon]="item.icon" size="sm" />
                {{ item.label }}
              </button>
            }
          </div>
        </div>

        <div>
          <label for="lk-theme-select" class="mb-2 block text-sm font-medium">
            Color Theme ({{ themes.length }})
          </label>
          <select
            id="lk-theme-select"
            [value]="themeService.theme()"
            (change)="onThemeChange($event)"
            class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            @for (t of themes; track t.name) {
              <option [value]="t.name">{{ t.title }} ({{ t.category }})</option>
            }
          </select>
        </div>

        <div>
          <label for="lk-font-select" class="mb-2 block text-sm font-medium">
            Body Font
          </label>
          <select
            id="lk-font-select"
            [value]="themeService.bodyFont()"
            (change)="onFontChange($event)"
            class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            @for (f of fonts; track f.name) {
              <option [value]="f.name">{{ f.title }} ({{ f.type }})</option>
            }
          </select>
        </div>
      </div>

      <div>
        <span class="mb-2 block text-sm font-medium">Style Presets ({{ styles.length }})</span>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Style presets">
          @for (preset of styles; track preset.name) {
            <button
              type="button"
              (click)="themeService.setStyle(preset.name)"
              [attr.aria-pressed]="themeService.style() === preset.name"
              [class]="
                themeService.style() === preset.name
                  ? 'min-h-9 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground'
                  : 'min-h-9 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent'
              "
            >
              {{ preset.title }}
            </button>
          }
        </div>
      </div>

      <div class="grid gap-3 sm:grid-cols-4">
        <div class="rounded-md border border-border bg-background p-3 text-foreground">
          <div class="text-xs font-semibold">background</div>
          <div class="text-xs text-muted-foreground">foreground</div>
        </div>
        <div class="rounded-md bg-primary p-3 text-primary-foreground">
          <div class="text-xs font-semibold">primary</div>
          <div class="text-xs">primary-foreground</div>
        </div>
        <div class="rounded-md bg-secondary p-3 text-secondary-foreground">
          <div class="text-xs font-semibold">secondary</div>
          <div class="text-xs">secondary-foreground</div>
        </div>
        <div class="rounded-md bg-muted p-3 text-foreground">
          <div class="text-xs font-semibold">muted</div>
          <div class="text-xs">radius: var(--radius)</div>
        </div>
      </div>
    </div>
  `,
})
export class ThemeSwitcherDemoComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly themes = THEMES;
  protected readonly styles = STYLE_PRESETS;
  protected readonly fonts = FONT_DEFINITIONS;
  protected readonly resetIcon = RotateCcw;

  protected readonly modes: readonly { value: ColorMode; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  protected onThemeChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      this.themeService.setTheme(target.value);
    }
  }

  protected onFontChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) {
      this.themeService.setBodyFont(target.value);
    }
  }
}
