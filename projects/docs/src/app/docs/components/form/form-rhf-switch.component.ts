import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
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
  selector: 'app-form-rhf-switch',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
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
        <form id="form-rhf-switch" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <lk-field orientation="horizontal" [invalid]="isInvalid()">
              <lk-field-content>
                <label lkFieldLabel for="form-rhf-switch-twoFactor">
                  Multi-factor authentication
                </label>
                <p lkFieldDescription>
                  Enable multi-factor authentication to secure your account.
                </p>
                @if (isInvalid()) {
                  <lk-field-error>
                    It is highly recommended to enable two-factor authentication.
                  </lk-field-error>
                }
              </lk-field-content>
              <lk-switch
                id="form-rhf-switch-twoFactor"
                formControlName="twoFactor"
                [attr.aria-invalid]="isInvalid()"
              />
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
          <button lkButton type="submit" form="form-rhf-switch">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfSwitchComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    twoFactor: [false, [Validators.requiredTrue]],
  });

  readonly submittedData = signal<{ twoFactor: boolean } | null>(null);

  isInvalid(): boolean {
    const c = this.form.controls.twoFactor;
    return c.invalid && (c.touched || c.dirty);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submittedData.set(this.form.getRawValue());
  }

  onReset(): void {
    this.form.reset();
    this.submittedData.set(null);
  }
}
