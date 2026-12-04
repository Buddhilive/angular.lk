import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  type Signal,
} from '@angular/core';
import { MobileService } from '../services/mobile.service';

export const SIDEBAR_COOKIE_NAME = 'sidebar_state';
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
export const SIDEBAR_STORAGE_KEY = 'lk_sidebar_state';
export const SIDEBAR_KEYBOARD_SHORTCUT = 'b';

export type SidebarState = 'expanded' | 'collapsed';
export type SidebarPersistenceMode = 'cookie' | 'localStorage' | 'both' | 'none';

export interface SidebarConfig {
  defaultOpen?: boolean;
  persistence?: SidebarPersistenceMode;
  cookieName?: string;
  storageKey?: string;
}

/**
 * Signal-backed state service for `LkSidebar` (`useSidebar` equivalent).
 * Manages desktop expansion, mobile sheet state, `Cmd+B`/`Ctrl+B` shortcut, and SSR-safe persistence.
 */
@Injectable()
export class LkSidebarService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly mobileService = inject(MobileService);

  private readonly _open = signal(true);
  private readonly _openMobile = signal(false);
  private persistence: SidebarPersistenceMode = 'cookie';
  private cookieName = SIDEBAR_COOKIE_NAME;
  private storageKey = SIDEBAR_STORAGE_KEY;
  private externalSetter: ((value: boolean) => void) | null = null;

  /** Whether the viewport is currently below the mobile breakpoint (768px). */
  readonly isMobile: Signal<boolean> = this.mobileService.isMobile;

  /** Desktop sidebar open state. */
  readonly open: Signal<boolean> = this._open.asReadonly();

  /** Mobile drawer (`LkSheet`) open state. */
  readonly openMobile: Signal<boolean> = this._openMobile.asReadonly();

  /** Semantic desktop state (`'expanded' | 'collapsed'`). */
  readonly state: Signal<SidebarState> = computed(() =>
    this._open() ? 'expanded' : 'collapsed',
  );

  /**
   * Initializes configuration and hydrates persisted state in the browser.
   */
  configure(config: SidebarConfig, externalSetter?: (value: boolean) => void): void {
    this.persistence = config.persistence ?? 'cookie';
    this.cookieName = config.cookieName ?? SIDEBAR_COOKIE_NAME;
    this.storageKey = config.storageKey ?? SIDEBAR_STORAGE_KEY;
    this.externalSetter = externalSetter ?? null;

    const persisted = this.readPersistedState();
    const initial = persisted ?? config.defaultOpen ?? true;
    this._open.set(initial);
  }

  /** Synchronizes internal signal from a controlled `open` model without re-writing persistence. */
  syncControlledOpen(value: boolean): void {
    if (this._open() !== value) {
      this._open.set(value);
    }
  }

  /** Sets desktop sidebar open state and persists it if enabled. */
  setOpen(value: boolean | ((prev: boolean) => boolean)): void {
    const next = typeof value === 'function' ? value(this._open()) : value;
    this._open.set(next);
    this.externalSetter?.(next);
    this.writePersistedState(next);
  }

  /** Sets mobile sheet open state. */
  setOpenMobile(value: boolean | ((prev: boolean) => boolean)): void {
    const next = typeof value === 'function' ? value(this._openMobile()) : value;
    this._openMobile.set(next);
  }

  /** Toggles mobile sheet on mobile viewports or desktop expansion otherwise. */
  toggleSidebar(): void {
    if (this.isMobile()) {
      this.setOpenMobile((open) => !open);
    } else {
      this.setOpen((open) => !open);
    }
  }

  private readPersistedState(): boolean | null {
    if (!isPlatformBrowser(this.platformId) || this.persistence === 'none') {
      return null;
    }

    if (this.persistence === 'localStorage' || this.persistence === 'both') {
      try {
        const stored = this.document.defaultView?.localStorage?.getItem(this.storageKey);
        if (stored === 'true') return true;
        if (stored === 'false') return false;
      } catch {
        // Ignore restricted storage access
      }
    }

    if (this.persistence === 'cookie' || this.persistence === 'both') {
      try {
        const cookieStr = this.document.cookie ?? '';
        const prefix = `${this.cookieName}=`;
        const match = cookieStr
          .split(';')
          .map((part) => part.trim())
          .find((part) => part.startsWith(prefix));
        if (match) {
          const raw = match.slice(prefix.length);
          if (raw === 'true') return true;
          if (raw === 'false') return false;
        }
      } catch {
        // Ignore restricted cookie access
      }
    }

    return null;
  }

  private writePersistedState(openState: boolean): void {
    if (!isPlatformBrowser(this.platformId) || this.persistence === 'none') {
      return;
    }

    if (this.persistence === 'cookie' || this.persistence === 'both') {
      try {
        this.document.cookie = `${this.cookieName}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; SameSite=Lax`;
      } catch {
        // Ignore restricted cookie access
      }
    }

    if (this.persistence === 'localStorage' || this.persistence === 'both') {
      try {
        this.document.defaultView?.localStorage?.setItem(this.storageKey, String(openState));
      } catch {
        // Ignore restricted storage access
      }
    }
  }
}
