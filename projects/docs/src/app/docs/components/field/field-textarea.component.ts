import { Component } from '@angular/core';
import {
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldSet,
  LkTextarea,
} from 'lk';

@Component({
  selector: 'app-field-textarea',
  imports: [LkField, LkFieldDescription, LkFieldGroup, LkFieldLabel, LkFieldSet, LkTextarea],
  template: `
    <div class="w-full max-w-md">
      <fieldset lkFieldSet>
        <lk-field-group>
          <lk-field>
            <label lkFieldLabel for="field-textarea-feedback">Feedback</label>
            <textarea
              lkTextarea
              id="field-textarea-feedback"
              placeholder="Your feedback helps us improve..."
              rows="4"
            ></textarea>
            <p lkFieldDescription>Share your thoughts about our service.</p>
          </lk-field>
        </lk-field-group>
      </fieldset>
    </div>
  `,
})
export class FieldTextareaComponent {}
