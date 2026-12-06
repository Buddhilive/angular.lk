import { DOCUMENT } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeService, provideLkTheme } from './theme.service';

function createColorSchemeMock(initialDark: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mql = {
    matches: initialDark,
    media: '(prefers-color-scheme: dark)',
    addEventListener: vi.fn((_type: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.add(cb);
    }),
    removeEventListener: vi.fn((_type: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.delete(cb);
    }),
  };

  return {
    matchMedia: vi.fn(() => mql as unknown as MediaQueryList),
    trigger(nextDark: boolean) {
      mql.matches = nextDark;
      const event = { matches: nextDark } as MediaQueryListEvent;
      for (const cb of listeners) {
        cb(event);
      }
    },
  };
}

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-style');
    document.documentElement.style.removeProperty('--font-sans');
    document.documentElement.style.removeProperty('--font-heading');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('syncs system color scheme changes to resolvedMode and .dark class', () => {
    const schemeMock = createColorSchemeMock(false);
    vi.stubGlobal('matchMedia', schemeMock.matchMedia);

    TestBed.configureTestingModule({
      providers: [provideLkTheme({ storageKey: undefined })],
    });
    const service = TestBed.inject(ThemeService);
    const doc = TestBed.inject(DOCUMENT);
    TestBed.flushEffects();

    expect(service.mode()).toBe('system');
    expect(service.resolvedMode()).toBe('light');
    expect(doc.documentElement.classList.contains('dark')).toBe(false);

    schemeMock.trigger(true);
    TestBed.flushEffects();
    expect(service.resolvedMode()).toBe('dark');
    expect(doc.documentElement.classList.contains('dark')).toBe(true);
  });

  it('switches themes, style presets, and fonts cleanly and falls back on invalid names', () => {
    const schemeMock = createColorSchemeMock(false);
    vi.stubGlobal('matchMedia', schemeMock.matchMedia);

    TestBed.configureTestingModule({
      providers: [provideLkTheme({ storageKey: undefined })],
    });
    const service = TestBed.inject(ThemeService);
    const doc = TestBed.inject(DOCUMENT);

    service.setTheme('stone');
    TestBed.flushEffects();
    expect(service.theme()).toBe('stone');
    expect(doc.documentElement.getAttribute('data-theme')).toBe('stone');

    service.setTheme('non-existent-theme');
    TestBed.flushEffects();
    expect(service.theme()).toBe('neutral');
    expect(doc.documentElement.getAttribute('data-theme')).toBe('neutral');

    service.setStyle('lyra');
    TestBed.flushEffects();
    expect(service.style()).toBe('lyra');
    expect(doc.documentElement.getAttribute('data-style')).toBe('lyra');

    service.setBodyFont('geist');
    TestBed.flushEffects();
    expect(doc.documentElement.style.getPropertyValue('--font-sans')).toContain('Geist');

    service.setHeadingFont('merriweather');
    TestBed.flushEffects();
    expect(doc.documentElement.style.getPropertyValue('--font-heading')).toContain('Merriweather');
  });

  it('persists and restores state via localStorage and degrades gracefully on SecurityError', () => {
    const schemeMock = createColorSchemeMock(false);
    vi.stubGlobal('matchMedia', schemeMock.matchMedia);

    TestBed.configureTestingModule({
      providers: [provideLkTheme({ storageKey: 'lk-test-theme' })],
    });
    const first = TestBed.inject(ThemeService);
    first.setMode('dark');
    first.setTheme('blue');
    first.setStyle('nova');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideLkTheme({ storageKey: 'lk-test-theme' })],
    });
    const restored = TestBed.inject(ThemeService);
    expect(restored.mode()).toBe('dark');
    expect(restored.theme()).toBe('blue');
    expect(restored.style()).toBe('nova');

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    expect(() => restored.setTheme('emerald')).not.toThrow();
    expect(restored.theme()).toBe('emerald');
  });

  it('runs safely in SSR (server platform) without touching DOM or storage', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        provideLkTheme({ defaultMode: 'dark', defaultTheme: 'zinc' }),
      ],
    });

    const service = TestBed.inject(ThemeService);
    expect(service.resolvedMode()).toBe('dark');
    expect(service.theme()).toBe('zinc');
    expect(() => service.setMode('light')).not.toThrow();
    expect(service.resolvedMode()).toBe('light');
  });
});
