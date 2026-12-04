import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkTabs,
  LkTabsContent,
  LkTabsList,
  LkTabsTrigger,
  type TabsOrientation,
} from './tabs';

describe('LkTabs', () => {
  it('links tab triggers and panels and supports roving arrow-key navigation', () => {
    @Component({
      imports: [LkTabs, LkTabsList, LkTabsTrigger, LkTabsContent],
      template: `
        <lk-tabs [orientation]="orientation()" [(value)]="value">
          <lk-tabs-list variant="line">
            <button lkTabsTrigger value="account">Account</button>
            <button lkTabsTrigger value="security" [disabled]="true">Security</button>
            <button lkTabsTrigger value="password">Password</button>
          </lk-tabs-list>
          <lk-tabs-content value="account">Account settings</lk-tabs-content>
          <lk-tabs-content value="security">Security settings</lk-tabs-content>
          <lk-tabs-content value="password">Password settings</lk-tabs-content>
        </lk-tabs>
      `,
    })
    class Host {
      readonly orientation = signal<TabsOrientation>('horizontal');
      readonly value = signal('account');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    fixture.detectChanges();

    const list = fixture.nativeElement.querySelector('[role="tablist"]') as HTMLElement;
    const tabs = Array.from(
      fixture.nativeElement.querySelectorAll('[role="tab"]'),
    ) as HTMLButtonElement[];
    const panels = Array.from(
      fixture.nativeElement.querySelectorAll('[role="tabpanel"]'),
    ) as HTMLElement[];

    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[2].getAttribute('tabindex')).toBe('-1');
    expect(panels[0].hasAttribute('hidden')).toBe(false);
    expect(panels[2].hasAttribute('hidden')).toBe(true);

    // ArrowRight skips disabled tab and selects Password
    tabs[0].focus();
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBe('password');
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    expect(panels[2].hasAttribute('hidden')).toBe(false);
    expect(panels[0].hasAttribute('hidden')).toBe(true);

    // Home jumps back to first enabled tab
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('account');
  });
});
