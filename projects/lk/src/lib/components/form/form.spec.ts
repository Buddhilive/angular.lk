import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { LkInput } from '../input/input';
import {
  LkFormDescription,
  LkFormField,
  LkFormLabel,
  LkFormMessage,
} from './form';

describe('LkForm', () => {
  it('surfaces Reactive Forms validation errors and wires aria-invalid', async () => {
    @Component({
      imports: [
        ReactiveFormsModule,
        LkFormField,
        LkFormLabel,
        LkFormDescription,
        LkFormMessage,
        LkInput,
      ],
      template: `
        <lk-form-field [control]="ctrl">
          <label lkFormLabel>Username</label>
          <input lkInput [formControl]="ctrl" />
          <p lkFormDescription>Public handle.</p>
          <p lkFormMessage></p>
        </lk-form-field>
      `,
    })
    class Host {
      readonly ctrl = new FormControl('', Validators.required);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const msg = fixture.nativeElement.querySelector('[data-slot="form-message"]') as HTMLElement;

    expect(input.getAttribute('aria-invalid')).toBeNull();
    expect(msg.textContent?.trim()).toBe('');

    fixture.componentInstance.ctrl.markAsTouched();
    await fixture.whenStable();

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(msg.textContent?.trim()).toBe('This field is required.');
  });

  it('surfaces Angular Signal Forms validation errors', async () => {
    @Component({
      imports: [FormField, LkFormField, LkFormLabel, LkFormMessage, LkInput],
      template: `
        <lk-form-field [signalField]="sf.email">
          <label lkFormLabel>Email</label>
          <input lkInput [formField]="sf.email" />
          <p lkFormMessage></p>
        </lk-form-field>
      `,
    })
    class Host {
      readonly model = signal({ email: '' });
      readonly sf = form(this.model, (p) => {
        required(p.email, { message: 'Email cannot be empty' });
      });
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();

    const msg = fixture.nativeElement.querySelector('[data-slot="form-message"]') as HTMLElement;
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(msg.textContent?.trim()).toBe('Email cannot be empty');
  });
});
