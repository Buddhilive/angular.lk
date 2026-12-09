import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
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
  selector: 'app-form-rhf-array',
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
        <form id="form-rhf-array" [formGroup]="form" (ngSubmit)="onSubmit()">
          <fieldset lkFieldSet class="gap-4">
            <legend lkFieldLegend variant="label">Email Addresses</legend>
            <p lkFieldDescription>Add up to 5 email addresses where we can contact you.</p>
            <lk-field-group class="gap-4" formArrayName="emails">
              @for (ctrl of emails.controls; track $index) {
                <lk-field orientation="horizontal" [invalid]="isItemInvalid($index)">
                  <lk-field-content>
                    <lk-input-group>
                      <input
                        lkInputGroupInput
                        [id]="'form-rhf-array-email-' + $index"
                        [formControl]="ctrl"
                        [attr.aria-invalid]="isItemInvalid($index)"
                        [attr.aria-label]="'Email address ' + ($index + 1)"
                        placeholder="name@example.com"
                        type="email"
                        autocomplete="email"
                      />
                      @if (emails.length > 1) {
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
                    @if (isItemInvalid($index)) {
                      <lk-field-error>Enter a valid email address.</lk-field-error>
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
                [disabled]="emails.length >= 5"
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
          <button lkButton type="submit" form="form-rhf-array">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfArrayComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly xIcon = LucideX;

  readonly form = this.fb.group({
    emails: this.fb.array([this.createEmailControl(), this.createEmailControl()]),
  });

  readonly submittedData = signal<{ emails: string[] } | null>(null);

  get emails() {
    return this.form.controls.emails;
  }

  private createEmailControl() {
    return this.fb.nonNullable.control('', [Validators.required, Validators.email]);
  }

  isItemInvalid(index: number): boolean {
    const c = this.emails.at(index);
    return c.invalid && (c.touched || c.dirty);
  }

  addEmail(): void {
    if (this.emails.length >= 5) return;
    this.emails.push(this.createEmailControl());
  }

  removeEmail(index: number): void {
    if (this.emails.length <= 1) return;
    this.emails.removeAt(index);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submittedData.set({ emails: this.emails.getRawValue() });
  }

  onReset(): void {
    this.emails.clear();
    this.emails.push(this.createEmailControl());
    this.emails.push(this.createEmailControl());
    this.submittedData.set(null);
  }
}
