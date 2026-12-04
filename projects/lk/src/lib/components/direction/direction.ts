import { DOCUMENT } from '@angular/common';
import { computed, Directive, inject, InjectionToken, input, signal, type Signal } from '@angular/core';

export type TextDirection = 'ltr' | 'rtl';

/**
 * Injection token providing the active `TextDirection` signal for a subtree.
 */
export const LK_DIRECTION = new InjectionToken<Signal<TextDirection>>('LK_DIRECTION');

/**
 * Injects the nearest ancestor `[lkDirection]` signal, falling back to `document.documentElement.dir` or `'ltr'`.
 */
export function injectDirection(): Signal<TextDirection> {
  const provided = inject(LK_DIRECTION, { optional: true });
  if (provided) {
    return provided;
  }

  const doc = inject(DOCUMENT, { optional: true });
  const docDir: TextDirection = doc?.documentElement?.dir === 'rtl' ? 'rtl' : 'ltr';
  return signal<TextDirection>(docDir).asReadonly();
}

/**
 * Sets the native `dir` attribute and provides an isolated `LK_DIRECTION` signal for descendants.
 */
@Directive({
  selector: '[lkDirection]',
  providers: [
    {
      provide: LK_DIRECTION,
      useFactory: () => inject(LkDirection).direction,
    },
  ],
  host: {
    '[attr.dir]': 'direction()',
  },
})
export class LkDirection {
  readonly lkDirection = input<TextDirection>('ltr');

  readonly direction: Signal<TextDirection> = computed(() =>
    this.lkDirection() === 'rtl' ? 'rtl' : 'ltr',
  );
}
