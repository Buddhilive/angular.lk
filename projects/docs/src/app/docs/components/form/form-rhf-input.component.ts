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
  LkFieldDescription,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-form-rhf-input',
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
    LkFieldDescription,
    LkFieldError,
    LkFieldGroup,
    LkFieldLabel,
    LkInput,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Profile Settings</lk-card-title>
        <lk-card-description>Update your profile information below.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-rhf-input" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <lk-field [invalid]="isInvalid()">
              <label lkFieldLabel for="form-rhf-input-username">Username</label>
              <input
                lkInput
                id="form-rhf-input-username"
                formControlName="username"
                [attr.aria-invalid]="isInvalid()"
                placeholder="shadcn"
                autocomplete="username"
              />
              <p lkFieldDescription>
                This is your public display name. Must be between 3 and 10 characters. Must only
                contain letters, numbers, and underscores.
              </p>
              @if (isInvalid()) {
                <lk-field-error>{{ usernameError() }}</lk-field-error>
              }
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
          <button lkButton type="submit" form="form-rhf-input">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfInputComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    username: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(10),
        Validators.pattern(/^[a-zA-Z0-9_]+$/),
      ],
    ],
  });

  readonly submittedData = signal<{ username: string } | null>(null);

  isInvalid(): boolean {
    const c = this.form.controls.username;
    return c.invalid && (c.touched || c.dirty);
  }

  usernameError(): string {
    const errors = this.form.controls.username.errors;
    if (errors?.['maxlength']) return 'Username must be at most 10 characters.';
    if (errors?.['pattern']) {
      return 'Username can only contain letters, numbers, and underscores.';
    }
    return 'Username must be at least 3 characters.';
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
