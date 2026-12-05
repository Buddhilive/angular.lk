import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkHoverCard, LkHoverCardContent, LkHoverCardTrigger } from './hover-card';

describe('LkHoverCard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('opens after openDelay, stays open when pointer enters content, and closes after closeDelay', () => {
    @Component({
      imports: [LkHoverCard, LkHoverCardTrigger, LkHoverCardContent],
      template: `
        <lk-hover-card [(open)]="open" [openDelay]="300" [closeDelay]="200">
          <a href="#user" lkHoverCardTrigger>@angular</a>
          <lk-hover-card-content>
            <p>Angular Layout Kit</p>
          </lk-hover-card-content>
        </lk-hover-card>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="hover-card-trigger"]',
    ) as HTMLAnchorElement;

    trigger.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(300);
    fixture.detectChanges();
    expect(fixture.componentInstance.open()).toBe(true);

    const content = document.querySelector('[data-slot="hover-card-content"]') as HTMLElement;
    expect(content).toBeTruthy();

    // Pointer leaves trigger and enters content within closeDelay
    trigger.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(100);
    content.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(300);
    fixture.detectChanges();
    expect(fixture.componentInstance.open()).toBe(true);

    // Pointer leaves content -> closes after closeDelay
    content.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(200);
    fixture.detectChanges();
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
