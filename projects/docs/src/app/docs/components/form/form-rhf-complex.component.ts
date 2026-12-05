import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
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

function minOneAddon(control: AbstractControl<string[]>): ValidationErrors | null {
  return control.value.length >= 1 ? null : { required: true };
}

@Component({
  selector: 'app-form-rhf-complex',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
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
        <form id="form-rhf-complex" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend>Subscription Plan</legend>
              <p lkFieldDescription>Choose your subscription plan.</p>
              <lk-radio-group formControlName="plan" aria-label="Subscription Plan">
                <label lkFieldLabel for="form-rhf-complex-basic">
                  <lk-field orientation="horizontal">
                    <lk-field-content>
                      <lk-field-title>Basic</lk-field-title>
                      <p lkFieldDescription>For individuals and small teams</p>
                    </lk-field-content>
                    <lk-radio-group-item value="basic" id="form-rhf-complex-basic" />
                  </lk-field>
                </label>
                <label lkFieldLabel for="form-rhf-complex-pro">
                  <lk-field orientation="horizontal">
                    <lk-field-content>
                      <lk-field-title>Pro</lk-field-title>
                      <p lkFieldDescription>For businesses with higher demands</p>
                    </lk-field-content>
                    <lk-radio-group-item value="pro" id="form-rhf-complex-pro" />
                  </lk-field>
                </label>
              </lk-radio-group>
              @if (isInvalid('plan')) {
                <lk-field-error>Please select a subscription plan.</lk-field-error>
              }
            </fieldset>

            <lk-field-separator />

            <lk-field [invalid]="isInvalid('billingPeriod')">
              <label lkFieldLabel for="form-rhf-complex-billing">Billing Period</label>
              <lk-select formControlName="billingPeriod">
                <button
                  lkSelectTrigger
                  id="form-rhf-complex-billing"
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
              @if (isInvalid('billingPeriod')) {
                <lk-field-error>Please select a billing period.</lk-field-error>
              }
            </lk-field>

            <lk-field-separator />

            <fieldset lkFieldSet>
              <legend lkFieldLegend>Add-ons</legend>
              <p lkFieldDescription>Select additional features you'd like to include.</p>
              <lk-field-group data-slot="checkbox-group">
                @for (addon of addons; track addon.id) {
                  <lk-field orientation="horizontal" [invalid]="isInvalid('addons')">
                    <lk-checkbox
                      [id]="'form-rhf-complex-' + addon.id"
                      [checked]="form.controls.addons.value.includes(addon.id)"
                      (checkedChange)="toggleAddon(addon.id, $event)"
                    />
                    <lk-field-content>
                      <label lkFieldLabel [for]="'form-rhf-complex-' + addon.id">
                        {{ addon.title }}
                      </label>
                      <p lkFieldDescription>{{ addon.description }}</p>
                    </lk-field-content>
                  </lk-field>
                }
              </lk-field-group>
              @if (isInvalid('addons')) {
                <lk-field-error>Please select at least one add-on.</lk-field-error>
              }
            </fieldset>

            <lk-field-separator />

            <lk-field orientation="horizontal">
              <lk-field-content>
                <label lkFieldLabel for="form-rhf-complex-email">Email Notifications</label>
                <p lkFieldDescription>Receive email updates about your subscription</p>
              </lk-field-content>
              <lk-switch id="form-rhf-complex-email" formControlName="emailNotifications" />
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
          <button lkButton type="submit" form="form-rhf-complex">Save Preferences</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfComplexComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly addons = [
    { id: 'analytics', title: 'Analytics', description: 'Advanced analytics and reporting' },
    { id: 'backup', title: 'Backup', description: 'Automated daily backups' },
    { id: 'support', title: 'Priority Support', description: '24/7 premium customer support' },
  ] as const;

  readonly form = this.fb.nonNullable.group({
    plan: ['basic', [Validators.required]],
    billingPeriod: ['', [Validators.required]],
    addons: [[] as string[], [minOneAddon]],
    emailNotifications: [false],
  });

  readonly submittedData = signal<ReturnType<typeof this.form.getRawValue> | null>(null);

  isInvalid(name: 'plan' | 'billingPeriod' | 'addons'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  toggleAddon(id: string, checked: boolean): void {
    const current = this.form.controls.addons.value;
    const next = checked
      ? current.includes(id)
        ? current
        : [...current, id]
      : current.filter((item) => item !== id);
    this.form.controls.addons.setValue(next);
    this.form.controls.addons.markAsDirty();
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submittedData.set(this.form.getRawValue());
  }

  onReset(): void {
    this.form.reset({
      plan: 'basic',
      billingPeriod: '',
      addons: [],
      emailNotifications: false,
    });
    this.submittedData.set(null);
  }
}
