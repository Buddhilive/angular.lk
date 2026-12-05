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
  LkFieldContent,
  LkFieldDescription,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSet,
  LkFieldTitle,
  LkRadioGroup,
  LkRadioGroupItem,
} from 'lk';

@Component({
  selector: 'app-form-rhf-radiogroup',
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
    LkFieldLegend,
    LkFieldSet,
    LkFieldTitle,
    LkRadioGroup,
    LkRadioGroupItem,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Subscription Plan</lk-card-title>
        <lk-card-description>See pricing and features for each plan.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-rhf-radiogroup" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend>Plan</legend>
              <p lkFieldDescription>You can upgrade or downgrade your plan at any time.</p>
              <lk-radio-group formControlName="plan" aria-label="Subscription Plan">
                @for (plan of plans; track plan.id) {
                  <label lkFieldLabel [for]="'form-rhf-radiogroup-' + plan.id">
                    <lk-field orientation="horizontal" [invalid]="isInvalid()">
                      <lk-field-content>
                        <lk-field-title>{{ plan.title }}</lk-field-title>
                        <p lkFieldDescription>{{ plan.description }}</p>
                      </lk-field-content>
                      <lk-radio-group-item
                        [value]="plan.id"
                        [id]="'form-rhf-radiogroup-' + plan.id"
                      />
                    </lk-field>
                  </label>
                }
              </lk-radio-group>
              @if (isInvalid()) {
                <lk-field-error>You must select a subscription plan to continue.</lk-field-error>
              }
            </fieldset>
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
          <button lkButton type="submit" form="form-rhf-radiogroup">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfRadiogroupComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly plans = [
    {
      id: 'starter',
      title: 'Starter (100K tokens/month)',
      description: 'For everyday use with basic features.',
    },
    {
      id: 'pro',
      title: 'Pro (1M tokens/month)',
      description: 'For advanced AI usage with more features.',
    },
    {
      id: 'enterprise',
      title: 'Enterprise (Unlimited tokens)',
      description: 'For large teams and heavy usage.',
    },
  ] as const;

  readonly form = this.fb.nonNullable.group({
    plan: ['', [Validators.required]],
  });

  readonly submittedData = signal<{ plan: string } | null>(null);

  isInvalid(): boolean {
    const c = this.form.controls.plan;
    return c.invalid && (c.touched || c.dirty);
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
