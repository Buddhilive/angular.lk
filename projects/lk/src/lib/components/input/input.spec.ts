import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { LK_FIELD_CONTEXT, type LkFieldContext } from '../../utils/field-context';
import { LkInput } from './input';

describe('LkInput', () => {
  it('applies data-slot, merges custom classes, and binds LK_FIELD_CONTEXT', async () => {
    const mockCtx: LkFieldContext = {
      controlId: signal('email-id'),
      describedBy: signal('email-desc'),
      invalid: signal(true),
      registerDescription: () => () => {},
      registerError: () => () => {},
    };

    @Component({
      imports: [LkInput],
      providers: [{ provide: LK_FIELD_CONTEXT, useValue: mockCtx }],
      template: `<input lkInput class="max-w-xs" type="email" />`,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('data-slot')).toBe('input');
    expect(input.getAttribute('id')).toBe('email-id');
    expect(input.getAttribute('aria-describedby')).toBe('email-desc');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.className).toContain('max-w-xs');
    expect(input.className).toContain('border-input');
  });

  it('works with Reactive Forms FormControl', async () => {
    @Component({
      imports: [LkInput, ReactiveFormsModule],
      template: `<input lkInput [formControl]="ctrl" />`,
    })
    class Host {
      readonly ctrl = new FormControl('initial');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('initial');

    input.value = 'updated';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.componentInstance.ctrl.value).toBe('updated');

    fixture.componentInstance.ctrl.disable();
    await fixture.whenStable();
    expect(input.disabled).toBe(true);
  });

  it('works with Angular Signal Forms [formField]', async () => {
    @Component({
      imports: [LkInput, FormField],
      template: `<input lkInput [formField]="f.name" />`,
    })
    class Host {
      readonly model = signal({ name: 'Ada' });
      readonly f = form(this.model);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('Ada');

    input.value = 'Grace';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.componentInstance.model().name).toBe('Grace');
  });
});
