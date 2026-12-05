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
  LkInput,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupText,
  LkInputGroupTextarea,
} from 'lk';

@Component({
  selector: 'app-form-tanstack-demo',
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
        <form id="form-tanstack-demo" (submit)="onSubmit($event)">
          <lk-field-group>
            <lk-field [invalid]="sf.title().touched() && sf.title().invalid()">
              <label lkFieldLabel for="form-tanstack-demo-title">Bug Title</label>
              <input
                lkInput
                id="form-tanstack-demo-title"
                [formField]="sf.title"
                placeholder="Login button not working on mobile"
                autocomplete="off"
              />
              @if (sf.title().touched() && sf.title().invalid()) {
                <lk-field-error [errors]="sf.title().errors()" />
              }
            </lk-field>
            <lk-field [invalid]="sf.description().touched() && sf.description().invalid()">
              <label lkFieldLabel for="form-tanstack-demo-description">Description</label>
              <lk-input-group>
                <textarea
                  lkInputGroupTextarea
                  id="form-tanstack-demo-description"
                  [formField]="sf.description"
                  placeholder="I'm having an issue with the login button on mobile."
                  rows="6"
                  class="min-h-24 resize-none"
                ></textarea>
                <lk-input-group-addon align="block-end">
                  <span lkInputGroupText class="tabular-nums">
                    {{ model().description.length }}/100 characters
                  </span>
                </lk-input-group-addon>
              </lk-input-group>
              <p lkFieldDescription>
                Include steps to reproduce, expected behavior, and what actually happened.
              </p>
              @if (sf.description().touched() && sf.description().invalid()) {
                <lk-field-error [errors]="sf.description().errors()" />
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
          <button lkButton type="submit" form="form-tanstack-demo">Submit</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormTanstackDemoComponent {
  readonly model = signal({ title: '', description: '' });
  readonly sf = form(this.model, (p) => {
    required(p.title, { message: 'Bug title must be at least 5 characters.' });
    minLength(p.title, 5, { message: 'Bug title must be at least 5 characters.' });
    maxLength(p.title, 32, { message: 'Bug title must be at most 32 characters.' });
    required(p.description, { message: 'Description must be at least 20 characters.' });
    minLength(p.description, 20, { message: 'Description must be at least 20 characters.' });
    maxLength(p.description, 100, { message: 'Description must be at most 100 characters.' });
  });
  readonly submittedData = signal<{ title: string; description: string } | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.title().markAsTouched();
    this.sf.description().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ title: '', description: '' });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
