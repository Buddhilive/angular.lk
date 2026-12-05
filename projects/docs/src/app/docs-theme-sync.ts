import {
  effect,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  untracked,
  type EnvironmentProviders,
} from '@angular/core';
import { NgDocThemeService } from '@ng-doc/app';
import { type ColorMode, ThemeService } from 'lk';

function ngDocThemeToColorMode(theme: string | null): ColorMode {
  if (theme === 'dark') return 'dark';
  if (theme === 'auto') return 'system';
  return 'light';
}

function colorModeToNgDocTheme(mode: ColorMode): string | undefined {
  if (mode === 'dark') return 'dark';
  if (mode === 'system') return 'auto';
  return undefined;
}

/**
 * Keeps NgDoc's `NgDocThemeService` (`data-theme`) and `lk`'s `ThemeService` (`.dark` class &
 * chart theming) bidirectionally synchronized, with NgDoc's persisted/default theme taking
 * precedence on initial load.
 */
export function provideDocsThemeSync(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const ngDocTheme = inject(NgDocThemeService);
      const lkTheme = inject(ThemeService);

      // Initialize lk mode from NgDoc's restored/default theme so there is no startup mismatch.
      lkTheme.setMode(ngDocThemeToColorMode(ngDocTheme.theme()));

      effect(() => {
        const mappedMode = ngDocThemeToColorMode(ngDocTheme.theme());
        if (untracked(lkTheme.mode) !== mappedMode) {
          lkTheme.setMode(mappedMode);
        }
      });

      effect(() => {
        const targetTheme = colorModeToNgDocTheme(lkTheme.mode()) ?? null;
        if (untracked(ngDocTheme.theme) !== targetTheme) {
          ngDocTheme.set(targetTheme ?? undefined);
        }
      });
    }),
  ]);
}
