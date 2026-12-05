import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LkCheckbox } from './checkbox';

describe('LkCheckbox', () => {
  it('renders native checkbox, toggles checked, and clears indeterminate on change', async () => {
    @Component({
      imports: [LkCheckbox],
      template: `<lk-checkbox [(checked)]="checked" [(indeterminate)]="indeterminate" />`,
    })
    class Host {
      readonly checked = signal(false);
      readonly indeterminate = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const hostEl = fixture.nativeElement.querySelector('lk-checkbox') as HTMLElement;
    const input = hostEl.querySelector('input[type="checkbox"]') as HTMLInputElement;

    expect(hostEl.getAttribute('data-state')).toBe('indeterminate');
    expect(input.indeterminate).toBe(true);

    input.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.checked()).toBe(true);
    expect(fixture.componentInstance.indeterminate()).toBe(false);
    expect(hostEl.getAttribute('data-state')).toBe('checked');
  });

  it('works with Reactive Forms FormControl and disabled state', async () => {
    @Component({
      imports: [LkCheckbox, ReactiveFormsModule],
      template: `<lk-checkbox [formControl]="ctrl" />`,
    })
    class Host {
      readonly ctrl = new FormControl(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input[type="checkbox"]') as HTMLInputElement;
    input.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.ctrl.value).toBe(true);

    fixture.componentInstance.ctrl.disable();
    await fixture.whenStable();
    expect(input.disabled).toBe(true);
  });

  it('works with Angular Signal Forms [formField]', async () => {
    @Component({
      imports: [LkCheckbox, FormField],
      template: `<lk-checkbox [formField]="f.accept" />`,
    })
    class Host {
      readonly model = signal({ accept: false });
      readonly f = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input[type="checkbox"]') as HTMLInputElement;
    input.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.model().accept).toBe(true);
  });
});
