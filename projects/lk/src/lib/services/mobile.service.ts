import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  type Signal,
  inject,
  signal,
} from '@angular/core';

/** Default mobile viewport threshold in pixels (matches Shadcn `use-mobile`). */
export const MOBILE_BREAKPOINT = 768;

/**
 * SSR-safe signal service tracking responsive viewport breakpoints via `matchMedia`.
 */
@Injectable({ providedIn: 'root' })
export class MobileService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  /** Whether the viewport is currently narrower than `MOBILE_BREAKPOINT` (768px). */
  readonly isMobile: Signal<boolean> = this.observeBreakpoint(MOBILE_BREAKPOINT);

  /**
   * Returns a reactive signal that is `true` while the viewport width is strictly less than `maxWidthPx`.
   */
  observeBreakpoint(
    maxWidthPx: number,
    destroyRef: DestroyRef = this.destroyRef,
  ): Signal<boolean> {
    if (!isPlatformBrowser(this.platformId)) {
      return signal(false).asReadonly();
    }

    const win = this.document.defaultView;
    if (!win || typeof win.matchMedia !== 'function') {
      return signal(false).asReadonly();
    }

    const query = `(max-width: ${maxWidthPx - 1}px)`;
    const mql = win.matchMedia(query);
    const matches = signal(mql.matches);

    const onChange = (event: MediaQueryListEvent) => {
      matches.set(event.matches);
    };

    mql.addEventListener('change', onChange);
    destroyRef.onDestroy(() => {
      mql.removeEventListener('change', onChange);
    });

    return matches.asReadonly();
  }
}

/**
 * Injection helper returning a lifecycle-bound signal for the given breakpoint (default `768px`).
 */
export function injectIsMobile(maxWidthPx = MOBILE_BREAKPOINT): Signal<boolean> {
  const mobileService = inject(MobileService);
  if (maxWidthPx === MOBILE_BREAKPOINT) {
    return mobileService.isMobile;
  }
  return mobileService.observeBreakpoint(maxWidthPx, inject(DestroyRef));
}
