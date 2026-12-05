import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkPopover,
  LkPopoverAnchor,
  LkPopoverContent,
  LkPopoverDescription,
  LkPopoverHeader,
  LkPopoverTitle,
  LkPopoverTrigger,
} from './popover';

describe('LkPopover', () => {
  it('opens overlay on trigger click, closes on ESC, and restores focus', async () => {
    @Component({
      imports: [
        LkPopover,
        LkPopoverTrigger,
        LkPopoverAnchor,
        LkPopoverContent,
        LkPopoverHeader,
        LkPopoverTitle,
        LkPopoverDescription,
      ],
      template: `
        <lk-popover [(open)]="open">
          <div lkPopoverAnchor>Anchor</div>
          <button type="button" lkPopoverTrigger>Open Popover</button>
          <lk-popover-content side="bottom" align="start">
            <lk-popover-header>
              <lk-popover-title>Dimensions</lk-popover-title>
              <lk-popover-description>Set layer dimensions.</lk-popover-description>
            </lk-popover-header>
          </lk-popover-content>
        </lk-popover>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="popover-trigger"]',
    ) as HTMLButtonElement;
    const focusSpy = vi.spyOn(trigger, 'focus');

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    trigger.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const content = document.querySelector('[data-slot="popover-content"]') as HTMLElement;
    expect(content).toBeTruthy();
    expect(content.textContent).toContain('Dimensions');

    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(fixture.componentInstance.open()).toBe(false);
    expect(focusSpy).toHaveBeenCalled();
  });
});
