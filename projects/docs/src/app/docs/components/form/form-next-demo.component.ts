import { Component, computed, signal } from '@angular/core';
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
  LkSpinner,
} from 'lk';

@Component({
  selector: 'app-form-next-demo',
  imports: [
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
    LkSpinner,
  ],
  template: `
    <lk-card class="w-full max-w-md">
      <lk-card-header>
        <lk-card-title>Bug Report</lk-card-title>
        <lk-card-description>Help us improve by reporting bugs you encounter.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-next-demo" (submit)="onSubmit($event)">
          <lk-field-group>
            <lk-field [invalid]="!!titleError()">
              <label lkFieldLabel for="form-next-demo-title">Bug Title</label>
              <input
                lkInput
                id="form-next-demo-title"
                name="title"
                [value]="title()"
                (input)="title.set($any($event.target).value)"
                [disabled]="pending()"
                [attr.aria-invalid]="!!titleError()"
                placeholder="Login button not working on mobile"
                autocomplete="off"
              />
              @if (titleError()) {
                <lk-field-error>{{ titleError() }}</lk-field-error>
              }
            </lk-field>
            <lk-field [invalid]="!!descriptionError()">
              <label lkFieldLabel for="form-next-demo-description">Description</label>
              <lk-input-group>
                <textarea
                  lkInputGroupTextarea
                  id="form-next-demo-description"
                  name="description"
                  [value]="description()"
                  (input)="description.set($any($event.target).value)"
                  placeholder="I'm having an issue with the login button on mobile."
                  rows="6"
                  class="min-h-24 resize-none"
                  [disabled]="pending()"
                  [attr.aria-invalid]="!!descriptionError()"
                ></textarea>
                <lk-input-group-addon align="block-end">
                  <span lkInputGroupText class="tabular-nums">
                    {{ description().length }}/100 characters
                  </span>
                </lk-input-group-addon>
              </lk-input-group>
              <p lkFieldDescription>
                Include steps to reproduce, expected behavior, and what actually happened.
              </p>
              @if (descriptionError()) {
                <lk-field-error>{{ descriptionError() }}</lk-field-error>
              }
            </lk-field>
          </lk-field-group>
        </form>
        @if (submitted()) {
          <p class="mt-4 text-sm text-emerald-600 dark:text-emerald-400" role="status">
            Thank you for your feedback. We'll review your report and get back to you soon.
          </p>
        }
      </lk-card-content>
      <lk-card-footer>
        <lk-field orientation="horizontal">
          <button lkButton type="submit" [disabled]="pending()" form="form-next-demo">
            @if (pending()) {
              <lk-spinner />
            }
            Submit
          </button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormNextDemoComponent {
  readonly title = signal('');
  readonly description = signal('');
  readonly pending = signal(false);
  readonly attempted = signal(false);
  readonly submitted = signal(false);

  readonly titleError = computed(() => {
    if (!this.attempted()) return null;
    const len = this.title().trim().length;
    if (len < 5) return 'Bug title must be at least 5 characters.';
    if (len > 32) return 'Bug title must be at most 32 characters.';
    return null;
  });

  readonly descriptionError = computed(() => {
    if (!this.attempted()) return null;
    const len = this.description().trim().length;
    if (len < 20) return 'Description must be at least 20 characters.';
    if (len > 100) return 'Description must be at most 100 characters.';
    return null;
  });

  onSubmit(event: Event): void {
    event.preventDefault();
    this.attempted.set(true);
    this.submitted.set(false);
    if (this.titleError() || this.descriptionError()) return;

    this.pending.set(true);
    setTimeout(() => {
      this.pending.set(false);
      this.submitted.set(true);
    }, 300);
  }
}
