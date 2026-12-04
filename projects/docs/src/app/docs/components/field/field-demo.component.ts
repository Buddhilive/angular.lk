import { Component } from '@angular/core';
import {
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSet,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-field-demo',
  imports: [
    LkField,
    LkFieldContent,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSet,
    LkInput,
  ],
  template: `
    <div class="max-w-md rounded-lg border border-border bg-card p-6">
      <fieldset lkFieldSet>
        <legend lkFieldLegend>Profile</legend>
        <lk-field-group>
          <lk-field>
            <label lkFieldLabel>Display Name</label>
            <lk-field-content>
              <input lkInput type="text" placeholder="Ada Lovelace" />
              <p lkFieldDescription>Shown on your public profile.</p>
            </lk-field-content>
          </lk-field>
        </lk-field-group>
      </fieldset>
    </div>
  `,
})
export class FieldDemoComponent {}
