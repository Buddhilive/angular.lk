import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkInput } from '../input/input';
import {
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSeparator,
  LkFieldSet,
} from './field';

describe('LkField', () => {
  it('coordinates controlId, aria-describedby, and aria-invalid across label, input, description, and error', async () => {
    @Component({
      imports: [
        LkFieldSet,
        LkFieldLegend,
        LkFieldGroup,
        LkField,
        LkFieldContent,
        LkFieldLabel,
        LkFieldDescription,
        LkFieldError,
        LkFieldSeparator,
        LkInput,
      ],
      template: `
        <fieldset lkFieldSet>
          <legend lkFieldLegend>Account</legend>
          <lk-field-group>
            <lk-field [invalid]="invalid()">
              <label lkFieldLabel>Email</label>
              <lk-field-content>
                <input lkInput type="email" />
                <p lkFieldDescription>Use your work email.</p>
                @if (invalid()) {
                  <lk-field-error [errors]="[{ message: 'Email is required' }]" />
                }
              </lk-field-content>
            </lk-field>
            <lk-field-separator>Or</lk-field-separator>
          </lk-field-group>
        </fieldset>
      `,
    })
    class Host {
      readonly invalid = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const label = fixture.nativeElement.querySelector('label') as HTMLLabelElement;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const desc = fixture.nativeElement.querySelector('[data-slot="field-description"]') as HTMLElement;
    const err = fixture.nativeElement.querySelector('[data-slot="field-error"]') as HTMLElement;

    expect(label.getAttribute('for')).toBe(input.getAttribute('id'));
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toContain(desc.id);
    expect(input.getAttribute('aria-describedby')).toContain(err.id);
    expect(err.getAttribute('role')).toBe('alert');
    expect(err.textContent?.trim()).toBe('Email is required');
  });
});
