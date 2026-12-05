import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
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
  LkSelect,
  LkSelectContent,
  LkSelectItem,
  LkSelectSeparator,
  LkSelectTrigger,
  LkSelectValue,
} from 'lk';

function notAutoValidator(control: AbstractControl<string>): ValidationErrors | null {
  return control.value === 'auto' ? { autoNotAllowed: true } : null;
}

@Component({
  selector: 'app-form-rhf-select',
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
    LkSelect,
    LkSelectContent,
    LkSelectItem,
    LkSelectSeparator,
    LkSelectTrigger,
    LkSelectValue,
  ],
  template: `
    <lk-card class="w-full sm:max-w-lg">
      <lk-card-header>
        <lk-card-title>Language Preferences</lk-card-title>
        <lk-card-description>Select your preferred spoken language.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-rhf-select" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <lk-field orientation="responsive" [invalid]="isInvalid()">
              <lk-field-content>
                <label lkFieldLabel for="form-rhf-select-language">Spoken Language</label>
                <p lkFieldDescription>For best results, select the language you speak.</p>
                @if (isInvalid()) {
                  <lk-field-error>{{ languageError() }}</lk-field-error>
                }
              </lk-field-content>
              <lk-select formControlName="language">
                <button
                  lkSelectTrigger
                  id="form-rhf-select-language"
                  [attr.aria-invalid]="isInvalid()"
                  class="min-w-[120px]"
                  aria-label="Spoken Language"
                >
                  <lk-select-value placeholder="Select" />
                </button>
                <lk-select-content>
                  <lk-select-item value="auto">Auto</lk-select-item>
                  <lk-select-separator />
                  @for (lang of spokenLanguages; track lang.value) {
                    <lk-select-item [value]="lang.value">{{ lang.label }}</lk-select-item>
                  }
                </lk-select-content>
              </lk-select>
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
          <button lkButton type="submit" form="form-rhf-select">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfSelectComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly spokenLanguages = [
    { label: 'English', value: 'en' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    { label: 'German', value: 'de' },
    { label: 'Italian', value: 'it' },
    { label: 'Chinese', value: 'zh' },
    { label: 'Japanese', value: 'ja' },
  ] as const;

  readonly form = this.fb.nonNullable.group({
    language: ['', [Validators.required, notAutoValidator]],
  });

  readonly submittedData = signal<{ language: string } | null>(null);

  isInvalid(): boolean {
    const c = this.form.controls.language;
    return c.invalid && (c.touched || c.dirty);
  }

  languageError(): string {
    if (this.form.controls.language.errors?.['autoNotAllowed']) {
      return 'Auto-detection is not allowed. Please select a specific language.';
    }
    return 'Please select your spoken language.';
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
