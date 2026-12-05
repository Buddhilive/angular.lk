import { Component } from '@angular/core';
import {
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSet,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-field-fieldset',
  imports: [
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSet,
    LkInput,
  ],
  template: `
    <div class="w-full max-w-md space-y-6">
      <fieldset lkFieldSet>
        <legend lkFieldLegend>Address Information</legend>
        <p lkFieldDescription>We need your address to deliver your order.</p>
        <lk-field-group>
          <lk-field>
            <label lkFieldLabel for="field-fieldset-street">Street Address</label>
            <input lkInput id="field-fieldset-street" type="text" placeholder="123 Main St" />
          </lk-field>
          <div class="grid grid-cols-2 gap-4">
            <lk-field>
              <label lkFieldLabel for="field-fieldset-city">City</label>
              <input lkInput id="field-fieldset-city" type="text" placeholder="New York" />
            </lk-field>
            <lk-field>
              <label lkFieldLabel for="field-fieldset-zip">Postal Code</label>
              <input lkInput id="field-fieldset-zip" type="text" placeholder="90502" />
            </lk-field>
          </div>
        </lk-field-group>
      </fieldset>
    </div>
  `,
})
export class FieldFieldsetComponent {}
