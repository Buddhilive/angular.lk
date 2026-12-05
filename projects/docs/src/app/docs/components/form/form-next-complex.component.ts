import { Component, computed, signal } from '@angular/core';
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
  LkSpinner,
  LkSwitch,
} from 'lk';

@Component({
  selector: 'app-form-next-complex',
  imports: [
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
    LkSpinner,
    LkSwitch,
  ],
  template: `
    <lk-card class="w-full max-w-sm">
      <lk-card-content class="pt-6">
        <form id="form-next-complex" (submit)="onSubmit($event)">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend>Subscription Plan</legend>
              <p lkFieldDescription>Choose your subscription plan.</p>
              <lk-radio-group [(value)]="plan" [disabled]="pending()" aria-label="Subscription Plan">
                <label lkFieldLabel for="form-next-complex-basic">
                  <lk-field orientation="horizontal">
                    <lk-field-content>
                      <lk-field-title>Basic</lk-field-title>
                      <p lkFieldDescription>For individuals and small teams</p>
                    </lk-field-content>
                    <lk-radio-group-item value="basic" id="form-next-complex-basic" />
                  </lk-field>
                </label>
                <label lkFieldLabel for="form-next-complex-pro">
                  <lk-field orientation="horizontal">
                    <lk-field-content>
                      <lk-field-title>Pro</lk-field-title>
                      <p lkFieldDescription>For businesses with higher demands</p>
                    </lk-field-content>
                    <lk-radio-group-item value="pro" id="form-next-complex-pro" />
                  </lk-field>
                </label>
              </lk-radio-group>
              @if (planError()) {
                <lk-field-error>{{ planError() }}</lk-field-error>
              }
            </fieldset>

            <lk-field-separator />

            <lk-field [invalid]="!!billingError()">
              <label lkFieldLabel for="form-next-complex-billing">Billing Period</label>
              <lk-select [(value)]="billingPeriod" [disabled]="pending()">
                <button
                  lkSelectTrigger
                  id="form-next-complex-billing"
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
              @if (billingError()) {
                <lk-field-error>{{ billingError() }}</lk-field-error>
              }
            </lk-field>

            <lk-field-separator />

            <fieldset lkFieldSet>
              <legend lkFieldLegend>Add-ons</legend>
              <p lkFieldDescription>Select additional features you'd like to include.</p>
              <lk-field-group data-slot="checkbox-group">
                @for (addon of addons; track addon.id) {
                  <lk-field orientation="horizontal" [invalid]="!!addonsError()">
                    <lk-checkbox
                      [id]="'form-next-complex-' + addon.id"
                      [checked]="selectedAddons().includes(addon.id)"
                      (checkedChange)="toggleAddon(addon.id, $event)"
                      [disabled]="pending()"
                    />
                    <lk-field-content>
                      <label lkFieldLabel [for]="'form-next-complex-' + addon.id">
                        {{ addon.title }}
                      </label>
                      <p lkFieldDescription>{{ addon.description }}</p>
                    </lk-field-content>
                  </lk-field>
                }
              </lk-field-group>
              @if (addonsError()) {
                <lk-field-error>{{ addonsError() }}</lk-field-error>
              }
            </fieldset>

            <lk-field-separator />

            <lk-field orientation="horizontal">
              <lk-field-content>
                <label lkFieldLabel for="form-next-complex-email">Email Notifications</label>
                <p lkFieldDescription>Receive email updates about your subscription</p>
              </lk-field-content>
              <lk-switch
                id="form-next-complex-email"
                [(checked)]="emailNotifications"
                [disabled]="pending()"
              />
            </lk-field>
          </lk-field-group>
        </form>
        @if (submitted()) {
          <p class="mt-4 text-sm text-emerald-600 dark:text-emerald-400" role="status">
            Preferences saved. Your subscription plan has been updated.
          </p>
        }
      </lk-card-content>
      <lk-card-footer>
        <lk-field orientation="horizontal" class="justify-end">
          <button lkButton type="submit" [disabled]="pending()" form="form-next-complex">
            @if (pending()) {
              <lk-spinner />
            }
            Save Preferences
          </button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormNextComplexComponent {
  protected readonly addons = [
    { id: 'analytics', title: 'Analytics', description: 'Advanced analytics and reporting' },
    { id: 'backup', title: 'Backup', description: 'Automated daily backups' },
    { id: 'support', title: 'Priority Support', description: '24/7 premium customer support' },
  ] as const;

  readonly plan = signal<string | null>('basic');
  readonly billingPeriod = signal<string | null>('monthly');
  readonly selectedAddons = signal<string[]>([]);
  readonly emailNotifications = signal(false);
  readonly pending = signal(false);
  readonly attempted = signal(false);
  readonly submitted = signal(false);

  readonly planError = computed(() => {
    if (!this.attempted()) return null;
    const val = this.plan();
    if (val !== 'basic' && val !== 'pro') return 'Please select a subscription plan.';
    return null;
  });

  readonly billingError = computed(() => {
    if (!this.attempted()) return null;
    if (!this.billingPeriod()) return 'Please select a billing period.';
    return null;
  });

  readonly addonsError = computed(() => {
    if (!this.attempted()) return null;
    if (this.selectedAddons().length < 1) return 'Please select at least one add-on.';
    return null;
  });

  toggleAddon(id: string, checked: boolean): void {
    this.selectedAddons.update((list) =>
      checked ? (list.includes(id) ? list : [...list, id]) : list.filter((item) => item !== id),
    );
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.attempted.set(true);
    this.submitted.set(false);
    if (this.planError() || this.billingError() || this.addonsError()) return;

    this.pending.set(true);
    setTimeout(() => {
      this.pending.set(false);
      this.submitted.set(true);
    }, 300);
  }
}
