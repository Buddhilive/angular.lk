import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSkeleton } from './skeleton';

describe('LkSkeleton', () => {
  it('renders with data-slot="skeleton", aria-hidden="true", reduced-motion class, and custom classes', async () => {
    @Component({
      imports: [LkSkeleton],
      template: `<lk-skeleton class="h-4 w-48" />`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-skeleton') as HTMLElement;
    expect(el.getAttribute('data-slot')).toBe('skeleton');
    expect(el.getAttribute('aria-hidden')).toBe('true');
    expect(el.className).toContain('motion-safe:animate-pulse');
    expect(el.className).toContain('bg-accent');
    expect(el.className).toContain('h-4');
    expect(el.className).toContain('w-48');
  });
});
