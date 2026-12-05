import { Component, signal } from '@angular/core';
import {
  LkField,
  LkFieldDescription,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSet,
  LkRadioGroup,
  LkRadioGroupItem,
} from 'lk';

@Component({
  selector: 'app-field-radio',
  imports: [
    LkField,
    LkFieldDescription,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSet,
    LkRadioGroup,
    LkRadioGroupItem,
  ],
  template: `
    <div class="w-full max-w-md">
      <fieldset lkFieldSet>
        <legend lkFieldLegend variant="label">Subscription Plan</legend>
        <p lkFieldDescription>Yearly and lifetime plans offer significant savings.</p>
        <lk-radio-group [(value)]="plan" aria-label="Subscription Plan">
          <lk-field orientation="horizontal">
            <lk-radio-group-item value="monthly" id="plan-monthly" />
            <label lkFieldLabel for="plan-monthly" class="font-normal">Monthly ($9.99/month)</label>
          </lk-field>
          <lk-field orientation="horizontal">
            <lk-radio-group-item value="yearly" id="plan-yearly" />
            <label lkFieldLabel for="plan-yearly" class="font-normal">Yearly ($99.99/year)</label>
          </lk-field>
          <lk-field orientation="horizontal">
            <lk-radio-group-item value="lifetime" id="plan-lifetime" />
            <label lkFieldLabel for="plan-lifetime" class="font-normal">Lifetime ($299.99)</label>
          </lk-field>
        </lk-radio-group>
      </fieldset>
    </div>
  `,
})
export class FieldRadioComponent {
  readonly plan = signal<string | null>('monthly');
}
