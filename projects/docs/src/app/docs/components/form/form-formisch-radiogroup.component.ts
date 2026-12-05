import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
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
  selector: 'app-form-formisch-radiogroup',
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
        <form id="form-formisch-radiogroup" (submit)="onSubmit($event)">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend>Plan</legend>
              <p lkFieldDescription>You can upgrade or downgrade your plan at any time.</p>
              <lk-radio-group [formField]="sf.plan" aria-label="Subscription Plan">
                @for (plan of plans; track plan.id) {
                  <label lkFieldLabel [for]="'form-formisch-radiogroup-' + plan.id">
                    <lk-field
                      orientation="horizontal"
                      [invalid]="sf.plan().touched() && sf.plan().invalid()"
                    >
                      <lk-field-content>
                        <lk-field-title>{{ plan.title }}</lk-field-title>
                        <p lkFieldDescription>{{ plan.description }}</p>
                      </lk-field-content>
                      <lk-radio-group-item
                        [value]="plan.id"
                        [id]="'form-formisch-radiogroup-' + plan.id"
                      />
                    </lk-field>
                  </label>
                }
              </lk-radio-group>
              @if (sf.plan().touched() && sf.plan().invalid()) {
                <lk-field-error [errors]="sf.plan().errors()" />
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
          <button lkButton type="submit" form="form-formisch-radiogroup">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormFormischRadiogroupComponent {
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

  readonly model = signal({ plan: '' });
  readonly sf = form(this.model, (p) => {
    required(p.plan, { message: 'You must select a subscription plan to continue.' });
  });
  readonly submittedData = signal<{ plan: string } | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.plan().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ plan: '' });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
