import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, maxLength, minLength, required } from '@angular/forms/signals';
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
  selector: 'app-form-formisch-textarea',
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
        <form id="form-formisch-textarea" (submit)="onSubmit($event)">
          <lk-field-group>
            <lk-field [invalid]="sf.about().touched() && sf.about().invalid()">
              <label lkFieldLabel for="form-formisch-textarea-about">More about you</label>
              <textarea
                lkTextarea
                id="form-formisch-textarea-about"
                [formField]="sf.about"
                placeholder="I'm a software engineer..."
                class="min-h-[120px]"
              ></textarea>
              <p lkFieldDescription>
                Tell us more about yourself. This will be used to help us personalize your
                experience.
              </p>
              @if (sf.about().touched() && sf.about().invalid()) {
                <lk-field-error [errors]="sf.about().errors()" />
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
          <button lkButton type="submit" form="form-formisch-textarea">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormFormischTextareaComponent {
  readonly model = signal({ about: '' });
  readonly sf = form(this.model, (p) => {
    required(p.about, { message: 'Please provide at least 10 characters.' });
    minLength(p.about, 10, { message: 'Please provide at least 10 characters.' });
    maxLength(p.about, 200, { message: 'Please keep it under 200 characters.' });
  });
  readonly submittedData = signal<{ about: string } | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.about().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ about: '' });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
