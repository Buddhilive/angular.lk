import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LucideCheck } from '@lucide/angular';
import { LkIcon } from './icon';

describe('LkIcon', () => {
  it('renders as decorative (aria-hidden="true") by default when no label is provided', async () => {
    @Component({
      imports: [LkIcon],
      template: `<lk-icon [icon]="checkIcon" size="md" class="text-primary" />`,
    })
    class TestHost {
      readonly checkIcon = LucideCheck;
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const hostEl = fixture.nativeElement.querySelector('lk-icon') as HTMLElement;
    expect(hostEl.getAttribute('aria-hidden')).toBe('true');
    expect(hostEl.getAttribute('role')).toBeNull();
    expect(hostEl.getAttribute('aria-label')).toBeNull();
    expect(hostEl.className).toContain('size-5');
    expect(hostEl.className).toContain('text-primary');
  });

  it('exposes role="img" and aria-label when a meaningful label is provided', async () => {
    @Component({
      imports: [LkIcon],
      template: `<lk-icon [icon]="checkIcon" label="Verified" />`,
    })
    class TestHost {
      readonly checkIcon = LucideCheck;
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const hostEl = fixture.nativeElement.querySelector('lk-icon') as HTMLElement;
    expect(hostEl.getAttribute('role')).toBe('img');
    expect(hostEl.getAttribute('aria-label')).toBe('Verified');
    expect(hostEl.getAttribute('aria-hidden')).toBeNull();
  });
});
