import { Component, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MOBILE_BREAKPOINT,
  MobileService,
  injectIsMobile,
} from './mobile.service';

interface MockMediaQueryList {
  matches: boolean;
  media: string;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  trigger: (matches: boolean) => void;
}

function createMockMatchMedia(initialMatchesByQuery: Record<string, boolean>) {
  const lists = new Map<string, MockMediaQueryList>();

  const matchMedia = vi.fn((query: string) => {
    const listeners = new Set<(event: MediaQueryListEvent) => void>();
    const mql: MockMediaQueryList = {
      matches: initialMatchesByQuery[query] ?? false,
      media: query,
      addEventListener: vi.fn((_type: string, cb: (event: MediaQueryListEvent) => void) => {
        listeners.add(cb);
      }),
      removeEventListener: vi.fn((_type: string, cb: (event: MediaQueryListEvent) => void) => {
        listeners.delete(cb);
      }),
      trigger(nextMatches: boolean) {
        mql.matches = nextMatches;
        const event = { matches: nextMatches, media: query } as MediaQueryListEvent;
        for (const cb of listeners) {
          cb(event);
        }
      },
    };
    lists.set(query, mql);
    return mql as unknown as MediaQueryList;
  });

  return { matchMedia, lists };
}

describe('MobileService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('tracks initial mobile state and updates reactively on media query change', () => {
    const query = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;
    const { matchMedia, lists } = createMockMatchMedia({ [query]: false });
    vi.stubGlobal('matchMedia', matchMedia);

    TestBed.configureTestingModule({});
    const service = TestBed.inject(MobileService);

    expect(service.isMobile()).toBe(false);

    lists.get(query)?.trigger(true);
    expect(service.isMobile()).toBe(true);

    lists.get(query)?.trigger(false);
    expect(service.isMobile()).toBe(false);
  });

  it('supports custom breakpoints via injectIsMobile and cleans up on destroy', () => {
    const customQuery = '(max-width: 1023px)';
    const defaultQuery = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;
    const { matchMedia, lists } = createMockMatchMedia({
      [defaultQuery]: false,
      [customQuery]: true,
    });
    vi.stubGlobal('matchMedia', matchMedia);

    @Component({
      template: '',
    })
    class TestHost {
      readonly isTablet = injectIsMobile(1024);
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);

    expect(fixture.componentInstance.isTablet()).toBe(true);
    lists.get(customQuery)?.trigger(false);
    expect(fixture.componentInstance.isTablet()).toBe(false);

    fixture.destroy();
    TestBed.resetTestingModule();
    expect(lists.get(customQuery)?.removeEventListener).toHaveBeenCalledTimes(1);
  });

  it('defaults to false without throwing in SSR (server platform)', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });

    const service = TestBed.inject(MobileService);
    expect(service.isMobile()).toBe(false);
    expect(service.observeBreakpoint(640)()).toBe(false);
  });
});
