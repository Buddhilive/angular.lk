import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import {
  LkCarousel,
  LkCarouselContent,
  LkCarouselDots,
  LkCarouselItem,
  LkCarouselNext,
  LkCarouselPrevious,
} from './carousel';

describe('LkCarousel', () => {
  it('navigates slides with buttons, dots, arrow keys, loop mode, and sets inert on off-screen slides', async () => {
    const resizeCallbacks: ResizeObserverCallback[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(cb: ResizeObserverCallback) {
          resizeCallbacks.push(cb);
        }
        observe() {}
        disconnect() {}
      },
    );

    @Component({
      imports: [
        LkCarousel,
        LkCarouselContent,
        LkCarouselItem,
        LkCarouselPrevious,
        LkCarouselNext,
        LkCarouselDots,
      ],
      template: `
        <lk-carousel [loop]="loop()">
          <lk-carousel-content>
            <lk-carousel-item>Slide 1</lk-carousel-item>
            <lk-carousel-item>Slide 2</lk-carousel-item>
            <lk-carousel-item>Slide 3</lk-carousel-item>
          </lk-carousel-content>
          <button lkCarouselPrevious></button>
          <button lkCarouselNext></button>
          <lk-carousel-dots />
        </lk-carousel>
      `,
    })
    class Host {
      readonly loop = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const carousel = root.querySelector('[data-slot="carousel"]') as HTMLElement;
    const track = root.querySelector('[data-slot="carousel-content"]') as HTMLElement;
    const slides = Array.from(root.querySelectorAll('[data-slot="carousel-item"]')) as HTMLElement[];
    const prev = root.querySelector('[data-slot="carousel-previous"]') as HTMLButtonElement;
    const next = root.querySelector('[data-slot="carousel-next"]') as HTMLButtonElement;

    Object.defineProperty(track, 'clientWidth', { value: 400, configurable: true });
    track.scrollTo = vi.fn();

    expect(carousel.getAttribute('aria-roledescription')).toBe('carousel');
    expect(prev.disabled).toBe(true);
    expect(next.disabled).toBe(false);
    expect(slides[0].hasAttribute('inert')).toBe(false);
    expect(slides[1].hasAttribute('inert')).toBe(true);

    // Next button advances to slide 2
    next.click();
    await fixture.whenStable();
    expect(prev.disabled).toBe(false);
    expect(slides[1].hasAttribute('inert')).toBe(false);
    expect(slides[0].hasAttribute('inert')).toBe(true);
    expect(track.scrollTo).toHaveBeenCalledWith({ left: 400 });

    // ArrowRight advances to slide 3
    carousel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(next.disabled).toBe(true);
    expect(slides[2].hasAttribute('inert')).toBe(false);

    // Loop mode wraps back to slide 1
    fixture.componentInstance.loop.set(true);
    await fixture.whenStable();
    expect(next.disabled).toBe(false);
    next.click();
    await fixture.whenStable();
    expect(slides[0].hasAttribute('inert')).toBe(false);

    // ResizeObserver callback runs cleanly
    resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));

    vi.unstubAllGlobals();
  });
});
