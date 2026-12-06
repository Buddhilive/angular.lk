import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkCollapsible, LkCollapsibleContent, LkCollapsibleTrigger } from './collapsible';

describe('LkCollapsible', () => {
  it('syncs controlled open model with native details toggle and respects disabled', () => {
    @Component({
      imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent],
      template: `
        <lk-collapsible [(open)]="open" [disabled]="disabled()">
          <span lkCollapsibleTrigger>Toggle details</span>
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

    const details = fixture.nativeElement.querySelector('details') as HTMLDetailsElement;
    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="collapsible-trigger"]',
    ) as HTMLElement;

    expect(details.open).toBe(false);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    details.open = true;
    details.dispatchEvent(new Event('toggle'));
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    details.open = false;
    details.dispatchEvent(new Event('toggle'));
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(true);
    expect(details.open).toBe(true);
  });

  it('toggles when clicking a native <button> trigger inside <summary>', () => {
    @Component({
      imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent],
      template: `
        <lk-collapsible [(open)]="open">
          <button type="button" lkCollapsibleTrigger>Toggle Button</button>
          <lk-collapsible-content>Body</lk-collapsible-content>
        </lk-collapsible>
      `,
    })
    class Host {
      readonly open = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const btn = fixture.nativeElement.querySelector('button[lkCollapsibleTrigger]') as HTMLButtonElement;
    btn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.open()).toBe(true);

    btn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
