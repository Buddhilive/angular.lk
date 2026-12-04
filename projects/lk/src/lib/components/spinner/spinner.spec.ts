import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSpinner } from './spinner';

describe('LkSpinner', () => {
  it('renders role="status", default aria-label="Loading", and reduced-motion spin', async () => {
    @Component({
      imports: [LkSpinner],
      template: `<lk-spinner />`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-spinner') as HTMLElement;
    expect(el.getAttribute('role')).toBe('status');
    expect(el.getAttribute('aria-label')).toBe('Loading');
    expect(el.className).toContain('motion-safe:animate-spin');
    expect(el.querySelector('svg')).not.toBeNull();
  });

  it('supports custom ariaLabel and class overrides', async () => {
    @Component({
      imports: [LkSpinner],
      template: `<lk-spinner ariaLabel="Saving changes" class="size-6 text-primary" />`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-spinner') as HTMLElement;
    expect(el.getAttribute('aria-label')).toBe('Saving changes');
    expect(el.className).toContain('size-6');
    expect(el.className).not.toContain('size-4');
  });
});
