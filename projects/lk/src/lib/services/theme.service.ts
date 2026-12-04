import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  InjectionToken,
  Injectable,
  PLATFORM_ID,
  type EnvironmentProviders,
  computed,
  inject,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { FONT_DEFINITIONS, type FontName } from '../tokens/fonts';
import { STYLE_PRESETS, type StyleName } from '../tokens/styles';
import { THEMES, type ThemeName } from '../tokens/themes';

export type ColorMode = 'light' | 'dark' | 'system';
export type ResolvedColorMode = 'light' | 'dark';

export interface LkThemeConfig {
  readonly defaultMode?: ColorMode;
  readonly defaultTheme?: ThemeName;
  readonly defaultStyle?: StyleName;
  readonly defaultBodyFont?: FontName;
  readonly defaultHeadingFont?: FontName | null;
  readonly storageKey?: string | null;
}

interface PersistedThemeState {
  mode?: ColorMode;
  theme?: ThemeName;
  style?: StyleName;
  bodyFont?: FontName;
  headingFont?: FontName | null;
}

const DEFAULT_STORAGE_KEY = 'lk-theme-state';
const VALID_MODES = new Set<ColorMode>(['light', 'dark', 'system']);
const VALID_THEMES = new Set<string>(THEMES.map((t) => t.name));
const VALID_STYLES = new Set<string>(STYLE_PRESETS.map((s) => s.name));
const FONT_BY_NAME = new Map(FONT_DEFINITIONS.map((f) => [f.name, f]));

export const LK_THEME_CONFIG = new InjectionToken<LkThemeConfig>(
  'LK_THEME_CONFIG',
);

/**
 * Configures initial defaults and storage behavior for `ThemeService`.
 */
export function provideLkTheme(config: LkThemeConfig = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: LK_THEME_CONFIG, useValue: config },
  ]);
}

/**
 * Signal-based runtime theme, color-mode, style-preset, and typography manager.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly config = inject(LK_THEME_CONFIG, { optional: true }) ?? {};

  private readonly storageKey =
    this.config.storageKey === undefined
      ? DEFAULT_STORAGE_KEY
      : this.config.storageKey;

  private readonly initialMode: ColorMode = this.config.defaultMode ?? 'system';
  private readonly initialTheme: ThemeName = this.normalizeTheme(
    this.config.defaultTheme,
  );
  private readonly initialStyle: StyleName = this.normalizeStyle(
    this.config.defaultStyle,
  );
  private readonly initialBodyFont: FontName = this.normalizeFont(
    this.config.defaultBodyFont,
  );
  private readonly initialHeadingFont: FontName | null =
    this.config.defaultHeadingFont
      ? this.normalizeFont(this.config.defaultHeadingFont)
      : null;

  private readonly systemPrefersDark = signal<boolean>(false);
  private readonly _mode = signal<ColorMode>(this.initialMode);
  private readonly _theme = signal<ThemeName>(this.initialTheme);
  private readonly _style = signal<StyleName>(this.initialStyle);
  private readonly _bodyFont = signal<FontName>(this.initialBodyFont);
  private readonly _headingFont = signal<FontName | null>(
    this.initialHeadingFont,
  );

  readonly mode = this._mode.asReadonly();
  readonly theme = this._theme.asReadonly();
  readonly style = this._style.asReadonly();
  readonly bodyFont = this._bodyFont.asReadonly();
  readonly headingFont = this._headingFont.asReadonly();

  readonly resolvedMode = computed<ResolvedColorMode>(() => {
    const current = this._mode();
    if (current === 'system') {
      return this.systemPrefersDark() ? 'dark' : 'light';
    }
    return current;
  });

  constructor() {
    this.initBrowserSync();
  }

  setMode(mode: ColorMode): void {
    if (!VALID_MODES.has(mode)) {
      return;
    }
    this._mode.set(mode);
    this.syncColorModeDom();
    this.persistState();
  }

  toggleMode(): void {
    const next: ResolvedColorMode =
      this.resolvedMode() === 'dark' ? 'light' : 'dark';
    this.setMode(next);
  }

  setTheme(theme: ThemeName | string): void {
    this._theme.set(this.normalizeTheme(theme));
    this.syncThemeDom();
    this.persistState();
  }

  setStyle(style: StyleName | string): void {
    this._style.set(this.normalizeStyle(style));
    this.syncStyleDom();
    this.persistState();
  }

  setBodyFont(font: FontName | string): void {
    this._bodyFont.set(this.normalizeFont(font));
    this.syncFontDom();
    this.persistState();
  }

  setHeadingFont(font: FontName | string | null): void {
    this._headingFont.set(font === null ? null : this.normalizeFont(font));
    this.syncFontDom();
    this.persistState();
  }

  reset(): void {
    this._mode.set(this.initialMode);
    this._theme.set(this.initialTheme);
    this._style.set(this.initialStyle);
    this._bodyFont.set(this.initialBodyFont);
    this._headingFont.set(this.initialHeadingFont);
    this.syncAllDom();
    this.persistState();
  }

  private initBrowserSync(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const win = this.document.defaultView;
    if (win && typeof win.matchMedia === 'function') {
      const mql = win.matchMedia('(prefers-color-scheme: dark)');
      this.systemPrefersDark.set(mql.matches);
      const onChange = (event: MediaQueryListEvent) => {
        this.systemPrefersDark.set(event.matches);
        if (this._mode() === 'system') {
          this.syncColorModeDom();
        }
      };
      mql.addEventListener('change', onChange);
      this.destroyRef.onDestroy(() => {
        mql.removeEventListener('change', onChange);
      });
    }

    this.restoreState();
    this.syncAllDom();
  }

  private syncAllDom(): void {
    this.syncColorModeDom();
    this.syncThemeDom();
    this.syncStyleDom();
    this.syncFontDom();
  }

  private syncColorModeDom(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const root = this.document.documentElement;
    const resolved = this.resolvedMode();
    root.classList.toggle('dark', resolved === 'dark');
    root.style.colorScheme = resolved;
  }

  private syncThemeDom(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.document.documentElement.setAttribute('data-theme', this._theme());
  }

  private syncStyleDom(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.document.documentElement.setAttribute('data-style', this._style());
  }

  private syncFontDom(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const rootStyle = this.document.documentElement.style;
    const bodyDef = FONT_BY_NAME.get(this._bodyFont());
    if (bodyDef) {
      rootStyle.setProperty(bodyDef.registryVariable, bodyDef.family);
    }

    const heading = this._headingFont();
    if (heading) {
      const headingDef = FONT_BY_NAME.get(heading);
      if (headingDef) {
        rootStyle.setProperty('--font-heading', headingDef.family);
      }
    } else {
      rootStyle.removeProperty('--font-heading');
    }
  }

  private restoreState(): void {
    if (!this.storageKey) {
      return;
    }
    const storage = this.safeStorage();
    if (!storage) {
      return;
    }
    try {
      const raw = storage.getItem(this.storageKey);
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw) as PersistedThemeState;
      if (parsed.mode && VALID_MODES.has(parsed.mode)) {
        this._mode.set(parsed.mode);
      }
      if (parsed.theme) {
        this._theme.set(this.normalizeTheme(parsed.theme));
      }
      if (parsed.style) {
        this._style.set(this.normalizeStyle(parsed.style));
      }
      if (parsed.bodyFont) {
        this._bodyFont.set(this.normalizeFont(parsed.bodyFont));
      }
      if (parsed.headingFont !== undefined) {
        this._headingFont.set(
          parsed.headingFont === null
            ? null
            : this.normalizeFont(parsed.headingFont),
        );
      }
    } catch {
      // Ignore malformed JSON or restricted storage errors.
    }
  }

  private persistState(): void {
    if (!this.storageKey || !isPlatformBrowser(this.platformId)) {
      return;
    }
    const storage = this.safeStorage();
    if (!storage) {
      return;
    }
    try {
      const payload: PersistedThemeState = {
        mode: this._mode(),
        theme: this._theme(),
        style: this._style(),
        bodyFont: this._bodyFont(),
        headingFont: this._headingFont(),
      };
      storage.setItem(this.storageKey, JSON.stringify(payload));
    } catch {
      // Ignore QuotaExceededError or SecurityError in restricted browsing modes.
    }
  }

  private safeStorage(): Storage | null {
    try {
      return this.document.defaultView?.localStorage ?? null;
    } catch {
      return null;
    }
  }

  private normalizeTheme(theme?: string): ThemeName {
    if (theme && VALID_THEMES.has(theme)) {
      return theme as ThemeName;
    }
    return 'neutral';
  }

  private normalizeStyle(style?: string): StyleName {
    if (style && VALID_STYLES.has(style)) {
      return style as StyleName;
    }
    return 'vega';
  }

  private normalizeFont(font?: string): FontName {
    if (font && FONT_BY_NAME.has(font as FontName)) {
      return font as FontName;
    }
    return 'inter';
  }
}
