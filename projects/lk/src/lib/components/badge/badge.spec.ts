import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkBadge, type BadgeVariant } from './badge';

describe('LkBadge', () => {
  it('renders element and attribute selectors with variant and class overrides', async () => {
    @Component({
      imports: [LkBadge],
      template: `
        <lk-badge [variant]="variant()">Status</lk-badge>
        <a lkBadge href="#docs" variant="outline" class="rounded-md">Link Badge</a>
      `,
    })
    class TestHost {
      readonly variant = signal<BadgeVariant>('default');
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const badge = fixture.nativeElement.querySelector('lk-badge') as HTMLElement;
    const linkBadge = fixture.nativeElement.querySelector('a[lkBadge]') as HTMLElement;

    expect(badge.getAttribute('data-slot')).toBe('badge');
    expect(badge.getAttribute('data-variant')).toBe('default');
    expect(badge.className).toContain('bg-primary');

    expect(linkBadge.getAttribute('data-slot')).toBe('badge');
    expect(linkBadge.getAttribute('data-variant')).toBe('outline');
    expect(linkBadge.className).toContain('rounded-md');

    fixture.componentInstance.variant.set('destructive');
    await fixture.whenStable();
    expect(badge.getAttribute('data-variant')).toBe('destructive');
    expect(badge.className).toContain('bg-destructive');
  });
});
