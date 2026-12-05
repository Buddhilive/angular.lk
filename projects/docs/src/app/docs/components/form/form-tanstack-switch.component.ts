import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, validate } from '@angular/forms/signals';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkSwitch,
} from 'lk';

@Component({
  selector: 'app-form-tanstack-switch',
  imports: [
    JsonPipe,
    FormField,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardFooter,
    LkCardHeader,
    LkCardTitle,
    LkField,
    LkFieldContent,
    LkFieldDescription,
    LkFieldError,
    LkFieldGroup,
    LkFieldLabel,
    LkSwitch,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Security Settings</lk-card-title>
        <lk-card-description>Manage your account security preferences.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-tanstack-switch" (submit)="onSubmit($event)">
          <lk-field-group>
            <lk-field
              orientation="horizontal"
              [invalid]="sf.twoFactor().touched() && sf.twoFactor().invalid()"
            >
              <lk-field-content>
                <label lkFieldLabel for="form-tanstack-switch-twoFactor">
                  Multi-factor authentication
                </label>
                <p lkFieldDescription>
                  Enable multi-factor authentication to secure your account.
                </p>
                @if (sf.twoFactor().touched() && sf.twoFactor().invalid()) {
                  <lk-field-error [errors]="sf.twoFactor().errors()" />
                }
              </lk-field-content>
              <lk-switch id="form-tanstack-switch-twoFactor" [formField]="sf.twoFactor" />
            </lk-field>
          </lk-field-group>
        </form>
        @if (submittedData()) {
          <pre
            class="mt-4 overflow-x-auto rounded-md bg-muted p-3 text-xs text-foreground"
            role="status"
          ><code>{{ submittedData() | json }}</code></pre>
        }
      </lk-card-content>
      <lk-card-footer>
        <lk-field orientation="horizontal">
          <button lkButton type="button" variant="outline" (click)="onReset()">Reset</button>
          <button lkButton type="submit" form="form-tanstack-switch">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormTanstackSwitchComponent {
  readonly model = signal({ twoFactor: false });
  readonly sf = form(this.model, (p) => {
    validate(p.twoFactor, ({ value }) =>
      value()
        ? null
        : {
            kind: 'requiredTrue',
            message: 'It is highly recommended to enable two-factor authentication.',
          },
    );
  });
  readonly submittedData = signal<{ twoFactor: boolean } | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.twoFactor().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ twoFactor: false });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
