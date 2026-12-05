import { Component } from '@angular/core';
import {
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldSet,
  LkInput,
} from 'lk';

@Component({
  selector: 'app-field-input',
  imports: [LkField, LkFieldDescription, LkFieldGroup, LkFieldLabel, LkFieldSet, LkInput],
  template: `
    <div class="w-full max-w-md">
      <fieldset lkFieldSet>
        <lk-field-group>
          <lk-field>
            <label lkFieldLabel for="field-input-username">Username</label>
            <input lkInput id="field-input-username" type="text" placeholder="Max Leiter" />
            <p lkFieldDescription>Choose a unique username for your account.</p>
          </lk-field>
          <lk-field>
            <label lkFieldLabel for="field-input-password">Password</label>
            <p lkFieldDescription>Must be at least 8 characters long.</p>
            <input lkInput id="field-input-password" type="password" placeholder="••••••••" />
          </lk-field>
        </lk-field-group>
      </fieldset>
    </div>
  `,
})
export class FieldInputComponent {}
