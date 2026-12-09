import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { applyEach, email, form, FormField, required } from '@angular/forms/signals';
import { LucideX } from '@lucide/angular';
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
  LkFieldLegend,
  LkFieldSet,
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
} from 'lk';

@Component({
  selector: 'app-form-formisch-array',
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
    LkFieldLegend,
    LkFieldSet,
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header class="border-b">
        <lk-card-title>Contact Emails</lk-card-title>
        <lk-card-description>Manage your contact email addresses.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-formisch-array" (submit)="onSubmit($event)">
          <fieldset lkFieldSet class="gap-4">
            <legend lkFieldLegend variant="label">Email Addresses</legend>
            <p lkFieldDescription>Add up to 5 email addresses where we can contact you.</p>
            <lk-field-group class="gap-4">
              @for (item of sf.emails; track $index) {
                <lk-field
                  orientation="horizontal"
                  [invalid]="item.address().touched() && item.address().invalid()"
                >
                  <lk-field-content>
                    <lk-input-group>
                      <input
                        lkInputGroupInput
                        [id]="'form-formisch-array-email-' + $index"
                        [formField]="item.address"
                        [attr.aria-label]="'Email address ' + ($index + 1)"
                        placeholder="name@example.com"
                        type="email"
                        autocomplete="email"
                      />
                      @if (model().emails.length > 1) {
                        <lk-input-group-addon align="inline-end">
                          <button
                            lkInputGroupButton
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            (click)="removeEmail($index)"
                            [attr.aria-label]="'Remove email ' + ($index + 1)"
                          >
                            <lk-icon [icon]="xIcon" size="sm" />
                          </button>
                        </lk-input-group-addon>
                      }
                    </lk-input-group>
                    @if (item.address().touched() && item.address().invalid()) {
                      <lk-field-error [errors]="item.address().errors()" />
                    }
                  </lk-field-content>
                </lk-field>
              }
              <button
                lkButton
                type="button"
                variant="outline"
                size="sm"
                (click)="addEmail()"
                [disabled]="model().emails.length >= 5"
              >
                Add Email Address
              </button>
            </lk-field-group>
          </fieldset>
        </form>
        @if (submittedData()) {
          <pre
            class="mt-4 overflow-x-auto rounded-md bg-muted p-3 text-xs text-foreground"
            role="status"
          ><code>{{ submittedData() | json }}</code></pre>
        }
      </lk-card-content>
      <lk-card-footer class="border-t">
        <lk-field orientation="horizontal">
          <button lkButton type="button" variant="outline" (click)="onReset()">Reset</button>
          <button lkButton type="submit" form="form-formisch-array">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormFormischArrayComponent {
  protected readonly xIcon = LucideX;

  readonly model = signal({ emails: [{ address: '' }, { address: '' }] });
  readonly sf = form(this.model, (p) => {
    applyEach(p.emails, (item) => {
      required(item.address, { message: 'Enter a valid email address.' });
      email(item.address, { message: 'Enter a valid email address.' });
    });
  });
  readonly submittedData = signal<{ emails: { address: string }[] } | null>(null);

  addEmail(): void {
    if (this.model().emails.length >= 5) return;
    this.model.update((m) => ({ emails: [...m.emails, { address: '' }] }));
  }

  removeEmail(index: number): void {
    if (this.model().emails.length <= 1) return;
    this.model.update((m) => ({ emails: m.emails.filter((_, i) => i !== index) }));
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    for (const item of this.sf.emails) {
      item.address().markAsTouched();
    }
    if (this.sf().invalid()) return;
    this.submittedData.set({ emails: this.model().emails.map((e) => ({ ...e })) });
  }

  onReset(): void {
    this.model.set({ emails: [{ address: '' }, { address: '' }] });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
