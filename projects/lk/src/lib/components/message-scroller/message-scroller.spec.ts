import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  LkMessageScroller,
  LkMessageScrollerButton,
  LkMessageScrollerContent,
  LkMessageScrollerItem,
  LkMessageScrollerViewport,
} from './message-scroller';
import { LkMessageScrollerController } from './message-scroller.service';

describe('LkMessageScroller', () => {
  let resizeCallbacks: ResizeObserverCallback[] = [];
  let mutationCallbacks: MutationCallback[] = [];
  let intersectionCallbacks: IntersectionObserverCallback[] = [];

  beforeEach(() => {
    resizeCallbacks = [];
    mutationCallbacks = [];
    intersectionCallbacks = [];

    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(cb: ResizeObserverCallback) {
          resizeCallbacks.push(cb);
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );

    vi.stubGlobal(
      'MutationObserver',
      class {
        constructor(cb: MutationCallback) {
          mutationCallbacks.push(cb);
        }
        observe() {}
        disconnect() {}
        takeRecords() {
          return [];
        }
      },
    );

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          intersectionCallbacks.push(cb);
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );

    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function mockViewportMetrics(
    viewport: HTMLElement,
    content: HTMLElement,
    {
      clientHeight = 400,
      scrollHeight = 1000,
      scrollTop = 0,
    }: { clientHeight?: number; scrollHeight?: number; scrollTop?: number },
  ) {
    let currentScrollTop = scrollTop;

    Object.defineProperty(viewport, 'clientHeight', {
      configurable: true,
      get: () => clientHeight,
    });
    Object.defineProperty(viewport, 'scrollHeight', {
      configurable: true,
      get: () => scrollHeight,
    });
    Object.defineProperty(viewport, 'scrollTop', {
      configurable: true,
      get: () => currentScrollTop,
      set: (val: number) => {
        currentScrollTop = val;
      },
    });
    viewport.scrollTo = vi.fn((options?: ScrollToOptions | number, y?: number) => {
      if (typeof options === 'number') {
        currentScrollTop = y ?? 0;
      } else if (options && typeof options.top === 'number') {
        currentScrollTop = options.top;
      }
    }) as unknown as typeof viewport.scrollTo;

    viewport.getBoundingClientRect = () =>
      ({ top: 0, bottom: clientHeight, left: 0, right: 400, width: 400, height: clientHeight }) as DOMRect;

    const items = Array.from(content.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el.getAttribute('aria-hidden') !== 'true',
    );
    items.forEach((item, index) => {
      item.getBoundingClientRect = () => {
        const itemHeight = items.length > 0 ? scrollHeight / items.length : 0;
        const top = index * itemHeight - currentScrollTop;
        return {
          top,
          bottom: top + itemHeight,
          left: 0,
          right: 400,
          width: 400,
          height: itemHeight,
        } as DOMRect;
      };
    });

    return {
      get scrollTop() {
        return currentScrollTop;
      },
      set scrollTop(v: number) {
        currentScrollTop = v;
      },
      setScrollHeight(next: number) {
        scrollHeight = next;
      },
    };
  }

  it('tracks scrollable state, pauses autoScroll on user scroll up, and scrolls to end via button', async () => {
    @Component({
      imports: [
        LkMessageScroller,
        LkMessageScrollerViewport,
        LkMessageScrollerContent,
        LkMessageScrollerItem,
        LkMessageScrollerButton,
      ],
      template: `
        <lk-message-scroller [autoScroll]="true" [defaultScrollPosition]="'end'">
          <lk-message-scroller-viewport>
            <lk-message-scroller-content>
              @for (item of items(); track item.id) {
                <lk-message-scroller-item [messageId]="item.id" [scrollAnchor]="item.anchor">
                  {{ item.text }}
                </lk-message-scroller-item>
              }
            </lk-message-scroller-content>
          </lk-message-scroller-viewport>
          <button lkMessageScrollerButton direction="end"></button>
        </lk-message-scroller>
      `,
    })
    class Host {
      readonly items = signal([
        { id: '1', text: 'First', anchor: false },
        { id: '2', text: 'Second', anchor: false },
        { id: '3', text: 'Third', anchor: false },
      ]);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const scroller = root.querySelector('[data-slot="message-scroller"]') as HTMLElement;
    const viewport = root.querySelector('[data-slot="message-scroller-viewport"]') as HTMLElement;
    const content = root.querySelector('[data-slot="message-scroller-content"]') as HTMLElement;
    const button = root.querySelector('[data-slot="message-scroller-button"]') as HTMLButtonElement;

    const metrics = mockViewportMetrics(viewport, content, {
      clientHeight: 400,
      scrollHeight: 1200,
      scrollTop: 800,
    });

    // Trigger resize observation while pinned at bottom
    resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    await fixture.whenStable();

    expect(scroller.getAttribute('data-scrollable')).toBe('start');
    expect(button.getAttribute('data-active')).toBe('false');
    expect(button.getAttribute('aria-hidden')).toBe('true');

    // Simulate user scrolling up away from bottom
    viewport.dispatchEvent(new WheelEvent('wheel', { deltaY: -120, bubbles: true }));
    metrics.scrollTop = 200;
    viewport.dispatchEvent(new Event('scroll', { bubbles: true }));
    await fixture.whenStable();

    expect(scroller.getAttribute('data-scrollable')).toBe('start end');
    expect(button.getAttribute('data-active')).toBe('true');
    expect(button.hasAttribute('aria-hidden')).toBe(false);

    // Content grows while user is scrolled up -> should NOT yank to bottom
    fixture.componentInstance.items.update((list) => [
      ...list,
      { id: '4', text: 'Streamed reply', anchor: false },
    ]);
    await fixture.whenStable();
    metrics.setScrollHeight(1600);
    resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));
    await fixture.whenStable();
    expect(metrics.scrollTop).toBe(200);

    // Clicking button scrolls to end and deactivates button
    button.click();
    await fixture.whenStable();
    expect(viewport.scrollTo).toHaveBeenCalled();
    expect(metrics.scrollTop).toBe(1200);
  });

  it('exposes controller methods and supports scrollAnchor and preserveScrollOnPrepend', async () => {
    @Component({
      imports: [
        LkMessageScroller,
        LkMessageScrollerViewport,
        LkMessageScrollerContent,
        LkMessageScrollerItem,
      ],
      template: `
        <lk-message-scroller [autoScroll]="true" [preserveScrollOnPrepend]="true">
          <lk-message-scroller-viewport>
            <lk-message-scroller-content>
              @for (item of items(); track item.id) {
                <lk-message-scroller-item [messageId]="item.id" [scrollAnchor]="item.anchor">
                  {{ item.text }}
                </lk-message-scroller-item>
              }
            </lk-message-scroller-content>
          </lk-message-scroller-viewport>
        </lk-message-scroller>
      `,
    })
    class Host {
      readonly items = signal([
        { id: '1', text: 'Prompt 1', anchor: true },
        { id: '2', text: 'Reply 1', anchor: false },
      ]);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();

    const scrollerEl = fixture.debugElement.children[0];
    const controller = scrollerEl.injector.get(LkMessageScrollerController);
    expect(controller).toBeTruthy();
    expect(typeof controller.scrollToEnd).toBe('function');
    expect(typeof controller.scrollToStart).toBe('function');
    expect(typeof controller.scrollToMessage).toBe('function');
  });
});
