import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkSeparator, type SeparatorOrientation } from './separator';

describe('LkSeparator', () => {
  it('renders as decorative horizontal separator by default', async () => {
    @Component({
      imports: [LkSeparator],
      template: `<lk-separator />`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-separator') as HTMLElement;
    expect(el.getAttribute('data-slot')).toBe('separator');
    expect(el.getAttribute('data-orientation')).toBe('horizontal');
    expect(el.getAttribute('role')).toBe('none');
    expect(el.getAttribute('aria-orientation')).toBeNull();
    expect(el.className).toContain('bg-border');
    expect(el.className).toContain('shrink-0');
  });

  it('exposes role="separator" and aria-orientation when decorative is false', async () => {
    @Component({
      imports: [LkSeparator],
      template: `<lk-separator [decorative]="false" [orientation]="orientation()" class="my-4" />`,
    })
    class TestHost {
      readonly orientation = signal<SeparatorOrientation>('vertical');
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-separator') as HTMLElement;
    expect(el.getAttribute('role')).toBe('separator');
    expect(el.getAttribute('aria-orientation')).toBe('vertical');
    expect(el.getAttribute('data-orientation')).toBe('vertical');
    expect(el.className).toContain('my-4');
    expect(el.className).toContain('h-full');
    expect(el.className).toContain('w-px');
  });

  it('allows custom height classes like h-4 to override default vertical height', async () => {
    @Component({
      imports: [LkSeparator],
      template: `<lk-separator orientation="vertical" class="mr-2 h-4" />`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const el = fixture.nativeElement.querySelector('lk-separator') as HTMLElement;
    const classes = el.className.split(/\s+/);
    expect(classes).toContain('w-px');
    expect(classes).toContain('mr-2');
    expect(classes).toContain('h-4');
    expect(classes).not.toContain('h-full');
    expect(classes).not.toContain('data-[orientation=vertical]:h-full');
  });
});
