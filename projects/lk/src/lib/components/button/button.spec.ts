import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkButton, type ButtonSize, type ButtonVariant } from './button';

describe('LkButton', () => {
  it('applies default variant, size, data-slot, and merges custom classes', async () => {
    @Component({
      imports: [LkButton],
      template: `<button lkButton class="px-10">Save</button>`,
    })
    class TestHost {}

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(btn.getAttribute('data-slot')).toBe('button');
    expect(btn.getAttribute('data-variant')).toBe('default');
    expect(btn.getAttribute('data-size')).toBe('default');
    expect(btn.className).toContain('bg-primary');
    expect(btn.className).toContain('px-10');
    expect(btn.className).not.toContain('px-4');
  });

  it('supports all variants and sizes reactively', async () => {
    @Component({
      imports: [LkButton],
      template: `<button lkButton [variant]="variant()" [size]="size()">Action</button>`,
    })
    class TestHost {
      readonly variant = signal<ButtonVariant>('destructive');
      readonly size = signal<ButtonSize>('icon-lg');
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(btn.getAttribute('data-variant')).toBe('destructive');
    expect(btn.getAttribute('data-size')).toBe('icon-lg');
    expect(btn.className).toContain('bg-destructive');
    expect(btn.className).toContain('size-10');

    fixture.componentInstance.variant.set('outline');
    fixture.componentInstance.size.set('xs');
    await fixture.whenStable();

    expect(btn.getAttribute('data-variant')).toBe('outline');
    expect(btn.getAttribute('data-size')).toBe('xs');
    expect(btn.className).toContain('border');
    expect(btn.className).toContain('h-6');
  });

  it('handles disabled state on native <button> and <a lkButton>', async () => {
    let clicked = false;

    @Component({
      imports: [LkButton],
      template: `
        <button lkButton disabled>Disabled Button</button>
        <a lkButton href="#target" [disabled]="true" (click)="onClick()">Disabled Link</a>
      `,
    })
    class TestHost {
      onClick(): void {
        clicked = true;
      }
    }

    const fixture = TestBed.configureTestingModule({
      imports: [TestHost],
    }).createComponent(TestHost);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;

    expect(btn.disabled).toBe(true);
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('tabindex')).toBe('-1');

    link.click();
    expect(clicked).toBe(false);
  });
});
