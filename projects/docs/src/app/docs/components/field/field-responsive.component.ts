import { Component } from '@angular/core';
import {
  LkButton,
  LkField,
  LkFieldContent,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSeparator,
  LkFieldSet,
  LkInput,
  LkTextarea,
} from 'lk';

@Component({
  selector: 'app-field-responsive',
  imports: [
    LkButton,
    LkField,
    LkFieldContent,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSeparator,
    LkFieldSet,
    LkInput,
    LkTextarea,
  ],
  template: `
    <div class="w-full max-w-4xl">
      <form (submit)="$event.preventDefault()">
        <fieldset lkFieldSet>
          <legend lkFieldLegend>Profile</legend>
          <p lkFieldDescription>Fill in your profile information.</p>
          <lk-field-separator />
          <lk-field-group>
            <lk-field orientation="responsive">
              <lk-field-content>
                <label lkFieldLabel for="field-responsive-name">Name</label>
                <p lkFieldDescription>Provide your full name for identification</p>
              </lk-field-content>
              <input lkInput id="field-responsive-name" placeholder="Evil Rabbit" required />
            </lk-field>
            <lk-field-separator />
            <lk-field orientation="responsive">
              <lk-field-content>
                <label lkFieldLabel for="field-responsive-message">Message</label>
                <p lkFieldDescription>
                  You can write your message here. Keep it short, preferably under 100 characters.
                </p>
              </lk-field-content>
              <textarea
                lkTextarea
                id="field-responsive-message"
                placeholder="Hello, world!"
                required
                class="min-h-[100px] resize-none sm:min-w-[300px]"
              ></textarea>
            </lk-field>
            <lk-field-separator />
            <lk-field orientation="responsive">
              <button lkButton type="submit">Submit</button>
              <button lkButton type="button" variant="outline">Cancel</button>
            </lk-field>
          </lk-field-group>
        </fieldset>
      </form>
    </div>
  `,
})
export class FieldResponsiveComponent {}
