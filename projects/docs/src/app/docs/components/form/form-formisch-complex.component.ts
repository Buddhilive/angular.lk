import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, required, validate } from '@angular/forms/signals';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardFooter,
  LkCheckbox,
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSeparator,
  LkFieldSet,
  LkFieldTitle,
  LkRadioGroup,
  LkRadioGroupItem,
  LkSelect,
  LkSelectContent,
  LkSelectItem,
  LkSelectTrigger,
  LkSelectValue,
  LkSwitch,
} from 'lk';

@Component({
  selector: 'app-form-formisch-complex',
  imports: [
    JsonPipe,
    FormField,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardFooter,
    LkCheckbox,
    LkField,
    LkFieldContent,
    LkFieldDescription,
    LkFieldError,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSeparator,
    LkFieldSet,
    LkFieldTitle,
    LkRadioGroup,
    LkRadioGroupItem,
    LkSelect,
    LkSelectContent,
    LkSelectItem,
    LkSelectTrigger,
    LkSelectValue,
    LkSwitch,
  ],
  template: `
    <lk-card class="w-full max-w-sm">
      <lk-card-content class="pt-6">
        <form id="form-formisch-complex" (submit)="onSubmit($event)">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend>Subscription Plan</legend>
              <p lkFieldDescription>Choose your subscription plan.</p>
              <lk-radio-group [formField]="sf.plan" aria-label="Subscription Plan">
                <label lkFieldLabel for="form-formisch-complex-basic">
                  <lk-field orientation="horizontal">
                    <lk-field-content>
                      <lk-field-title>Basic</lk-field-title>
                      <p lkFieldDescription>For individuals and small teams</p>
                    </lk-field-content>
                    <lk-radio-group-item value="basic" id="form-formisch-complex-basic" />
                  </lk-field>
                </label>
                <label lkFieldLabel for="form-formisch-complex-pro">
                  <lk-field orientation="horizontal">
                    <lk-field-content>
                      <lk-field-title>Pro</lk-field-title>
                      <p lkFieldDescription>For businesses with higher demands</p>
                    </lk-field-content>
                    <lk-radio-group-item value="pro" id="form-formisch-complex-pro" />
                  </lk-field>
                </label>
              </lk-radio-group>
              @if (sf.plan().touched() && sf.plan().invalid()) {
                <lk-field-error [errors]="sf.plan().errors()" />
              }
            </fieldset>

            <lk-field-separator />

            <lk-field [invalid]="sf.billingPeriod().touched() && sf.billingPeriod().invalid()">
              <label lkFieldLabel for="form-formisch-complex-billing">Billing Period</label>
              <lk-select [formField]="sf.billingPeriod">
                <button
                  lkSelectTrigger
                  id="form-formisch-complex-billing"
                  aria-label="Billing Period"
                >
                  <lk-select-value placeholder="Select" />
                </button>
                <lk-select-content>
                  <lk-select-item value="monthly">Monthly</lk-select-item>
                  <lk-select-item value="yearly">Yearly</lk-select-item>
                </lk-select-content>
              </lk-select>
              <p lkFieldDescription>Choose how often you want to be billed.</p>
              @if (sf.billingPeriod().touched() && sf.billingPeriod().invalid()) {
                <lk-field-error [errors]="sf.billingPeriod().errors()" />
              }
            </lk-field>

            <lk-field-separator />

            <fieldset lkFieldSet>
              <legend lkFieldLegend>Add-ons</legend>
              <p lkFieldDescription>Select additional features you'd like to include.</p>
              <lk-field-group data-slot="checkbox-group">
                @for (addon of addons; track addon.id) {
                  <lk-field
                    orientation="horizontal"
                    [invalid]="sf.addons().touched() && sf.addons().invalid()"
                  >
                    <lk-checkbox
                      [id]="'form-formisch-complex-' + addon.id"
                      [checked]="model().addons.includes(addon.id)"
                      (checkedChange)="toggleAddon(addon.id, $event)"
                    />
                    <lk-field-content>
                      <label lkFieldLabel [for]="'form-formisch-complex-' + addon.id">
                        {{ addon.title }}
                      </label>
                      <p lkFieldDescription>{{ addon.description }}</p>
                    </lk-field-content>
                  </lk-field>
                }
              </lk-field-group>
              @if (sf.addons().touched() && sf.addons().invalid()) {
                <lk-field-error [errors]="sf.addons().errors()" />
              }
            </fieldset>

            <lk-field-separator />

            <lk-field orientation="horizontal">
              <lk-field-content>
                <label lkFieldLabel for="form-formisch-complex-email">Email Notifications</label>
                <p lkFieldDescription>Receive email updates about your subscription</p>
              </lk-field-content>
              <lk-switch
                id="form-formisch-complex-email"
                [formField]="sf.emailNotifications"
              />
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
        <lk-field orientation="horizontal" class="justify-end">
          <button lkButton type="button" variant="outline" (click)="onReset()">Reset</button>
          <button lkButton type="submit" form="form-formisch-complex">Save Preferences</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormFormischComplexComponent {
  protected readonly addons = [
    { id: 'analytics', title: 'Analytics', description: 'Advanced analytics and reporting' },
    { id: 'backup', title: 'Backup', description: 'Automated daily backups' },
    { id: 'support', title: 'Priority Support', description: '24/7 premium customer support' },
  ] as const;

  readonly model = signal({
    plan: 'basic',
    billingPeriod: 'monthly',
    addons: [] as string[],
    emailNotifications: false,
  });

  readonly sf = form(this.model, (p) => {
    required(p.plan, { message: 'Please select a subscription plan.' });
    required(p.billingPeriod, { message: 'Please select a billing period.' });
    validate(p.addons, ({ value }) =>
      value().length >= 1
        ? null
        : { kind: 'minOne', message: 'Please select at least one add-on.' },
    );
  });

  readonly submittedData = signal<ReturnType<typeof this.model> | null>(null);

  toggleAddon(id: string, checked: boolean): void {
    this.sf.addons().markAsTouched();
    this.model.update((m) => ({
      ...m,
      addons: checked
        ? m.addons.includes(id)
          ? m.addons
          : [...m.addons, id]
        : m.addons.filter((a) => a !== id),
    }));
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.plan().markAsTouched();
    this.sf.billingPeriod().markAsTouched();
    this.sf.addons().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({
      plan: 'basic',
      billingPeriod: 'monthly',
      addons: [],
      emailNotifications: false,
    });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
