import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkCollapsible, LkCollapsibleContent, LkCollapsibleTrigger } from './collapsible';

describe('LkCollapsible', () => {
  it('toggles controlled open model, sets aria/data attributes, and respects disabled', () => {
    @Component({
      imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent],
      template: `
        <lk-collapsible [(open)]="open" [disabled]="disabled()">
          <button type="button" lkCollapsibleTrigger>Toggle details</button>
          <div class="always-visible">Pinned row</div>
          <lk-collapsible-content>Hidden panel</lk-collapsible-content>
        </lk-collapsible>
      `,
    })
    class Host {
      readonly open = signal(false);
      readonly disabled = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector('[data-slot="collapsible"]') as HTMLElement;
    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="collapsible-trigger"]',
    ) as HTMLButtonElement;
    const panel = fixture.nativeElement.querySelector('.lk-disclosure-panel') as HTMLElement;

    expect(root.getAttribute('data-state')).toBe('closed');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.hasAttribute('inert')).toBe(true);

    trigger.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(root.getAttribute('data-state')).toBe('open');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hasAttribute('inert')).toBe(false);

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    trigger.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(root.getAttribute('data-state')).toBe('open');
  });

  it('supports nested triggers and [lkCollapsible] directive on list items', () => {
    @Component({
      imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent],
      template: `
        <ul>
          <li lkCollapsible [open]="true" class="group/collapsible">
            <button type="button" lkCollapsibleTrigger>Platform</button>
            <lk-collapsible-content>Submenu</lk-collapsible-content>
          </li>
          <lk-collapsible [open]="false">
            <li>
              <button type="button" lkCollapsibleTrigger>Models</button>
              <lk-collapsible-content>Genesis</lk-collapsible-content>
            </li>
          </lk-collapsible>
        </ul>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const roots = fixture.nativeElement.querySelectorAll('[data-slot="collapsible"]');
    const triggers = fixture.nativeElement.querySelectorAll('[data-slot="collapsible-trigger"]');

    expect(roots[0].getAttribute('data-state')).toBe('open');
    expect(roots[1].getAttribute('data-state')).toBe('closed');

    (triggers[0] as HTMLButtonElement).click();
    (triggers[1] as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(roots[0].getAttribute('data-state')).toBe('closed');
    expect(roots[1].getAttribute('data-state')).toBe('open');
  });
});
