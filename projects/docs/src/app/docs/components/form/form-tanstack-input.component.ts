import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, maxLength, minLength, pattern, required } from '@angular/forms/signals';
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
  selector: 'app-form-tanstack-input',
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
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Profile Settings</lk-card-title>
        <lk-card-description>Update your profile information below.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-tanstack-input" (submit)="onSubmit($event)">
          <lk-field-group>
            <lk-field [invalid]="sf.username().touched() && sf.username().invalid()">
              <label lkFieldLabel for="form-tanstack-input-username">Username</label>
              <input
                lkInput
                id="form-tanstack-input-username"
                [formField]="sf.username"
                placeholder="shadcn"
                autocomplete="username"
              />
              <p lkFieldDescription>
                This is your public display name. Must be between 3 and 10 characters. Must only
                contain letters, numbers, and underscores.
              </p>
              @if (sf.username().touched() && sf.username().invalid()) {
                <lk-field-error [errors]="sf.username().errors()" />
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
          <button lkButton type="submit" form="form-tanstack-input">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormTanstackInputComponent {
  readonly model = signal({ username: '' });
  readonly sf = form(this.model, (p) => {
    required(p.username, { message: 'Username must be at least 3 characters.' });
    minLength(p.username, 3, { message: 'Username must be at least 3 characters.' });
    maxLength(p.username, 10, { message: 'Username must be at most 10 characters.' });
    pattern(p.username, /^[a-zA-Z0-9_]+$/, {
      message: 'Username can only contain letters, numbers, and underscores.',
    });
  });
  readonly submittedData = signal<{ username: string } | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.username().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ username: '' });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
