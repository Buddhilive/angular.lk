import { TestBed } from '@angular/core/testing';
import { LkSidebarService, SIDEBAR_COOKIE_NAME, SIDEBAR_STORAGE_KEY } from './sidebar.service';
import { MobileService } from './mobile.service';
import { signal } from '@angular/core';

describe('LkSidebarService', () => {
  const isMobileSignal = signal(false);

  beforeEach(() => {
    isMobileSignal.set(false);
    document.cookie = `${SIDEBAR_COOKIE_NAME}=; path=/; max-age=0`;
    localStorage.removeItem(SIDEBAR_STORAGE_KEY);

    TestBed.configureTestingModule({
      providers: [
        LkSidebarService,
        {
          provide: MobileService,
          useValue: { isMobile: isMobileSignal.asReadonly() },
        },
      ],
    });
  });

  it('initializes with defaultOpen and toggles desktop state with cookie persistence', () => {
    const service = TestBed.inject(LkSidebarService);
    service.configure({ defaultOpen: true, persistence: 'cookie' });

    expect(service.open()).toBe(true);
    expect(service.state()).toBe('expanded');

    service.toggleSidebar();
    expect(service.open()).toBe(false);
    expect(service.state()).toBe('collapsed');
    expect(document.cookie).toContain(`${SIDEBAR_COOKIE_NAME}=false`);
  });

  it('hydrates persisted state from cookie or localStorage', () => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, 'false');
    const service = TestBed.inject(LkSidebarService);
    service.configure({ defaultOpen: true, persistence: 'localStorage' });

    expect(service.open()).toBe(false);
    expect(service.state()).toBe('collapsed');
  });

  it('toggles openMobile instead of desktop open when on mobile viewport', () => {
    isMobileSignal.set(true);
    const service = TestBed.inject(LkSidebarService);
    service.configure({ defaultOpen: true, persistence: 'none' });

    expect(service.openMobile()).toBe(false);
    service.toggleSidebar();
    expect(service.openMobile()).toBe(true);
    expect(service.open()).toBe(true);
  });
});
