import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkScrollArea } from './scroll-area';

describe('LkScrollArea', () => {
  it('renders focusable viewport and updates scrollbar thumb on scroll overflow', () => {
    @Component({
      imports: [LkScrollArea],
      template: `
        <lk-scroll-area orientation="both" class="h-40 w-40">
          <div class="h-96 w-96">Long scrollable content</div>
        </lk-scroll-area>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const viewport = fixture.nativeElement.querySelector(
      '[data-slot="scroll-area-viewport"]',
    ) as HTMLDivElement;
    expect(viewport.getAttribute('tabindex')).toBe('0');

    Object.defineProperty(viewport, 'scrollHeight', { value: 400, configurable: true });
    Object.defineProperty(viewport, 'clientHeight', { value: 160, configurable: true });
    Object.defineProperty(viewport, 'scrollTop', { value: 120, configurable: true });
    viewport.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();

    const thumb = fixture.nativeElement.querySelector(
      '[data-slot="scroll-area-scrollbar"][data-orientation="vertical"] [data-slot="scroll-area-thumb"]',
    ) as HTMLElement;
    expect(thumb).toBeTruthy();
    expect(thumb.style.height).toBe('40%');
  });
});
