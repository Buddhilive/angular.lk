import { Component, computed, inject, signal } from '@angular/core';
import {
  type ColorMode,
  FONT_DEFINITIONS,
  LkBadge,
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardHeader,
  LkCardTitle,
  LkInput,
  LkLabel,
  STYLE_PRESETS,
  THEMES,
  ThemeService,
} from 'lk';

@Component({
  selector: 'app-theme-switcher-demo',
  imports: [
    LkBadge,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardHeader,
    LkCardTitle,
    LkInput,
    LkLabel,
  ],
  template: `
    <div class="space-y-6 rounded-xl border border-border bg-card p-6 text-card-foreground">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="space-y-1.5">
          <label lkLabel for="docs-theme-mode">Color Mode</label>
          <select
            id="docs-theme-mode"
            [value]="themeService.mode()"
            (change)="onModeChange($event)"
            class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            @for (option of modes; track option) {
              <option [value]="option">{{ option }}</option>
            }
          </select>
        </div>

        <div class="space-y-1.5">
          <label lkLabel for="docs-theme-palette">Color Theme (24)</label>
          <select
            id="docs-theme-palette"
            [value]="previewTheme()"
            (change)="onThemeChange($event)"
            class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            @for (item of themes; track item.name) {
              <option [value]="item.name">{{ item.title }} ({{ item.category }})</option>
            }
          </select>
        </div>

        <div class="space-y-1.5">
          <label lkLabel for="docs-theme-style">Style Preset (8)</label>
          <select
            id="docs-theme-style"
            [value]="previewStyle()"
            (change)="onStyleChange($event)"
            class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            @for (preset of styles; track preset.name) {
              <option [value]="preset.name">{{ preset.title }}</option>
            }
          </select>
        </div>

        <div class="space-y-1.5">
          <label lkLabel for="docs-theme-font">Body Font</label>
          <select
            id="docs-theme-font"
            [value]="themeService.bodyFont()"
            (change)="onBodyFontChange($event)"
            class="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            @for (font of fonts; track font.name) {
              <option [value]="font.name">{{ font.title }}</option>
            }
          </select>
        </div>
      </div>

      <div
        class="rounded-lg border border-border bg-background p-5 text-foreground"
        [class.dark]="isDark()"
        [attr.data-theme]="previewTheme()"
        [attr.data-style]="previewStyle()"
      >
        <lk-card>
          <lk-card-header>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <lk-card-title>Token Preview Surface</lk-card-title>
              <lk-badge variant="secondary">{{ previewTheme() }} / {{ previewStyle() }}</lk-badge>
            </div>
            <lk-card-description>
              Live oklch CSS variables synced with {{ themeService.resolvedMode() }} mode.
            </lk-card-description>
          </lk-card-header>
          <lk-card-content class="space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <button lkButton type="button">Primary</button>
              <button lkButton type="button" variant="secondary">Secondary</button>
              <button lkButton type="button" variant="outline">Outline</button>
              <button lkButton type="button" variant="destructive">Destructive</button>
            </div>
            <div class="max-w-sm space-y-1.5">
              <label lkLabel for="docs-preview-input">Sample Input</label>
              <input lkInput id="docs-preview-input" type="text" placeholder="Tokens applied live" />
            </div>
          </lk-card-content>
        </lk-card>
      </div>
    </div>
  `,
})
export class ThemeSwitcherDemoComponent {
  protected readonly themeService = inject(ThemeService);

  protected readonly modes: readonly ColorMode[] = ['light', 'dark', 'system'];
  protected readonly themes = THEMES;
  protected readonly styles = STYLE_PRESETS;
  protected readonly fonts = FONT_DEFINITIONS;

  protected readonly previewTheme = signal<string>(this.themeService.theme());
  protected readonly previewStyle = signal<string>(this.themeService.style());
  protected readonly isDark = computed(() => this.themeService.resolvedMode() === 'dark');

  protected onModeChange(event: Event): void {
    const mode = (event.target as HTMLSelectElement).value as ColorMode;
    this.themeService.setMode(mode);
  }

  protected onThemeChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.previewTheme.set(value);
  }

  protected onStyleChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.previewStyle.set(value);
    this.themeService.setStyle(value);
  }

  protected onBodyFontChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.themeService.setBodyFont(value);
  }
}
