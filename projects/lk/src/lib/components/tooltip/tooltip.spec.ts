import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkTooltip,
  LkTooltipContent,
  LkTooltipProvider,
  LkTooltipTrigger,
} from './tooltip';

describe('LkTooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('opens after delayDuration on hover/focus, sets aria-describedby, and closes on ESC', () => {
    @Component({
      imports: [LkTooltipProvider, LkTooltip, LkTooltipTrigger, LkTooltipContent],
      template: `
        <lk-tooltip-provider [delayDuration]="200">
          <lk-tooltip>
            <button type="button" lkTooltipTrigger>Hover me</button>
            <lk-tooltip-content>Add to library</lk-tooltip-content>
          </lk-tooltip>
        </lk-tooltip-provider>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="tooltip-trigger"]',
    ) as HTMLButtonElement;

    trigger.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(199);
    fixture.detectChanges();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();

    vi.advanceTimersByTime(1);
    fixture.detectChanges();
    const tooltip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tooltip).toBeTruthy();
    expect(tooltip.textContent).toContain('Add to library');
    expect(trigger.getAttribute('aria-describedby')).toBe(tooltip.id);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });
});
