import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, required, validate } from '@angular/forms/signals';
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

@Component({
  selector: 'app-form-tanstack-select',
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
        <form id="form-tanstack-select" (submit)="onSubmit($event)">
          <lk-field-group>
            <lk-field
              orientation="responsive"
              [invalid]="sf.language().touched() && sf.language().invalid()"
            >
              <lk-field-content>
                <label lkFieldLabel for="form-tanstack-select-language">Spoken Language</label>
                <p lkFieldDescription>For best results, select the language you speak.</p>
                @if (sf.language().touched() && sf.language().invalid()) {
                  <lk-field-error [errors]="sf.language().errors()" />
                }
              </lk-field-content>
              <lk-select [formField]="sf.language">
                <button
                  lkSelectTrigger
                  id="form-tanstack-select-language"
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
          <button lkButton type="submit" form="form-tanstack-select">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormTanstackSelectComponent {
  protected readonly spokenLanguages = [
    { label: 'English', value: 'en' },
    { label: 'Spanish', value: 'es' },
    { label: 'French', value: 'fr' },
    { label: 'German', value: 'de' },
    { label: 'Italian', value: 'it' },
    { label: 'Chinese', value: 'zh' },
    { label: 'Japanese', value: 'ja' },
  ] as const;

  readonly model = signal({ language: '' });
  readonly sf = form(this.model, (p) => {
    required(p.language, { message: 'Please select your spoken language.' });
    validate(p.language, ({ value }) =>
      value() === 'auto'
        ? {
            kind: 'autoNotAllowed',
            message: 'Auto-detection is not allowed. Please select a specific language.',
          }
        : null,
    );
  });
  readonly submittedData = signal<{ language: string } | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.language().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ language: '' });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
