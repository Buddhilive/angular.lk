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
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupText,
  LkInputGroupTextarea,
} from 'lk';

@Component({
  selector: 'app-form-rhf-demo',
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
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupText,
    LkInputGroupTextarea,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Bug Report</lk-card-title>
        <lk-card-description>Help us improve by reporting bugs you encounter.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-rhf-demo" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <lk-field [invalid]="isInvalid('title')">
              <label lkFieldLabel for="form-rhf-demo-title">Bug Title</label>
              <input
                lkInput
                id="form-rhf-demo-title"
                formControlName="title"
                [attr.aria-invalid]="isInvalid('title')"
                placeholder="Login button not working on mobile"
                autocomplete="off"
              />
              @if (isInvalid('title')) {
                <lk-field-error>{{ titleError() }}</lk-field-error>
              }
            </lk-field>
            <lk-field [invalid]="isInvalid('description')">
              <label lkFieldLabel for="form-rhf-demo-description">Description</label>
              <lk-input-group>
                <textarea
                  lkInputGroupTextarea
                  id="form-rhf-demo-description"
                  formControlName="description"
                  placeholder="I'm having an issue with the login button on mobile."
                  rows="6"
                  class="min-h-24 resize-none"
                  [attr.aria-invalid]="isInvalid('description')"
                ></textarea>
                <lk-input-group-addon align="block-end">
                  <span lkInputGroupText class="tabular-nums">
                    {{ form.controls.description.value.length }}/100 characters
                  </span>
                </lk-input-group-addon>
              </lk-input-group>
              <p lkFieldDescription>
                Include steps to reproduce, expected behavior, and what actually happened.
              </p>
              @if (isInvalid('description')) {
                <lk-field-error>{{ descriptionError() }}</lk-field-error>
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
          <button lkButton type="submit" form="form-rhf-demo">Submit</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfDemoComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(32)]],
    description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(100)]],
  });

  readonly submittedData = signal<{ title: string; description: string } | null>(null);

  isInvalid(name: 'title' | 'description'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  titleError(): string {
    const errors = this.form.controls.title.errors;
    if (errors?.['maxlength']) return 'Bug title must be at most 32 characters.';
    return 'Bug title must be at least 5 characters.';
  }

  descriptionError(): string {
    const errors = this.form.controls.description.errors;
    if (errors?.['maxlength']) return 'Description must be at most 100 characters.';
    return 'Description must be at least 20 characters.';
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
