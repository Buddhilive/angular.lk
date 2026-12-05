import { Component, signal } from '@angular/core';
import {
  LkCheckbox,
  LkField,
  LkFieldDescription,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSeparator,
  LkFieldSet,
} from 'lk';

@Component({
  selector: 'app-field-group',
  imports: [
    LkCheckbox,
    LkField,
    LkFieldDescription,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSeparator,
    LkFieldSet,
  ],
  template: `
    <div class="w-full max-w-md">
      <lk-field-group>
        <fieldset lkFieldSet>
          <legend lkFieldLegend variant="label">Responses</legend>
          <p lkFieldDescription>
            Get notified when ChatGPT responds to requests that take time, like research or image
            generation.
          </p>
          <lk-field-group data-slot="checkbox-group">
            <lk-field orientation="horizontal">
              <lk-checkbox id="field-group-push" [checked]="true" disabled />
              <label lkFieldLabel for="field-group-push" class="font-normal">
                Push notifications
              </label>
            </lk-field>
          </lk-field-group>
        </fieldset>
        <lk-field-separator />
        <fieldset lkFieldSet>
          <legend lkFieldLegend variant="label">Tasks</legend>
          <p lkFieldDescription>
            Get notified when tasks you've created have updates.
            <a href="#">Manage tasks</a>
          </p>
          <lk-field-group data-slot="checkbox-group">
            <lk-field orientation="horizontal">
              <lk-checkbox id="field-group-push-tasks" [(checked)]="pushTasks" />
              <label lkFieldLabel for="field-group-push-tasks" class="font-normal">
                Push notifications
              </label>
            </lk-field>
            <lk-field orientation="horizontal">
              <lk-checkbox id="field-group-email-tasks" [(checked)]="emailTasks" />
              <label lkFieldLabel for="field-group-email-tasks" class="font-normal">
                Email notifications
              </label>
            </lk-field>
          </lk-field-group>
        </fieldset>
      </lk-field-group>
    </div>
  `,
})
export class FieldGroupComponent {
  readonly pushTasks = signal(false);
  readonly emailTasks = signal(false);
}
