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
  LkTextarea,
} from 'lk';

@Component({
  selector: 'app-form-rhf-textarea',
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
    LkTextarea,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Personalization</lk-card-title>
        <lk-card-description>
          Customize your experience by telling us more about yourself.
        </lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-rhf-textarea" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <lk-field [invalid]="isInvalid()">
              <label lkFieldLabel for="form-rhf-textarea-about">More about you</label>
              <textarea
                lkTextarea
                id="form-rhf-textarea-about"
                formControlName="about"
                [attr.aria-invalid]="isInvalid()"
                placeholder="I'm a software engineer..."
                class="min-h-[120px]"
              ></textarea>
              <p lkFieldDescription>
                Tell us more about yourself. This will be used to help us personalize your
                experience.
              </p>
              @if (isInvalid()) {
                <lk-field-error>{{ aboutError() }}</lk-field-error>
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
          <button lkButton type="submit" form="form-rhf-textarea">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfTextareaComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    about: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
  });

  readonly submittedData = signal<{ about: string } | null>(null);

  isInvalid(): boolean {
    const c = this.form.controls.about;
    return c.invalid && (c.touched || c.dirty);
  }

  aboutError(): string {
    if (this.form.controls.about.errors?.['maxlength']) {
      return 'Please keep it under 200 characters.';
    }
    return 'Please provide at least 10 characters.';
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
