import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkToggle } from './toggle';

describe('LkToggle', () => {
  it('toggles aria-pressed and data-state on click', async () => {
    @Component({
      imports: [LkToggle],
      template: `<button lkToggle [(checked)]="bold" variant="outline" size="sm">B</button>`,
    })
    class Host {
      readonly bold = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    expect(btn.getAttribute('data-state')).toBe('off');

    btn.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.bold()).toBe(true);
    expect(btn.getAttribute('aria-pressed')).toBe('true');
    expect(btn.getAttribute('data-state')).toBe('on');
  });

  it('works with Reactive Forms and Signal Forms', async () => {
    @Component({
      imports: [LkToggle, ReactiveFormsModule, FormField],
      template: `
        <button lkToggle [formControl]="ctrl" class="rc">Italic</button>
        <button lkToggle [formField]="sf.underline" class="sf">Underline</button>
      `,
    })
    class Host {
      readonly ctrl = new FormControl(false);
      readonly model = signal({ underline: true });
      readonly sf = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const rcBtn = fixture.nativeElement.querySelector('button.rc') as HTMLButtonElement;
    rcBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe(true);

    const sfBtn = fixture.nativeElement.querySelector('button.sf') as HTMLButtonElement;
    sfBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().underline).toBe(false);
  });
});
