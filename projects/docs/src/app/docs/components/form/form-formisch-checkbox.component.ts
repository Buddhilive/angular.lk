import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, validate } from '@angular/forms/signals';
import {
  LkButton,
  LkCard,
  LkCardContent,
  LkCardDescription,
  LkCardFooter,
  LkCardHeader,
  LkCardTitle,
  LkCheckbox,
  LkField,
  LkFieldDescription,
  LkFieldError,
  LkFieldGroup,
  LkFieldLabel,
  LkFieldLegend,
  LkFieldSeparator,
  LkFieldSet,
} from 'lk';

@Component({
  selector: 'app-form-formisch-checkbox',
  imports: [
    JsonPipe,
    LkButton,
    LkCard,
    LkCardContent,
    LkCardDescription,
    LkCardFooter,
    LkCardHeader,
    LkCardTitle,
    LkCheckbox,
    LkField,
    LkFieldDescription,
    LkFieldError,
    LkFieldGroup,
    LkFieldLabel,
    LkFieldLegend,
    LkFieldSeparator,
    LkFieldSet,
  ],
  template: `
    <lk-card class="w-full sm:max-w-md">
      <lk-card-header>
        <lk-card-title>Notifications</lk-card-title>
        <lk-card-description>Manage your notification preferences.</lk-card-description>
      </lk-card-header>
      <lk-card-content>
        <form id="form-formisch-checkbox" (submit)="onSubmit($event)">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend variant="label">Responses</legend>
              <p lkFieldDescription>
                Get notified for requests that take time, like research or image generation.
              </p>
              <lk-field-group data-slot="checkbox-group">
                <lk-field orientation="horizontal">
                  <lk-checkbox
                    id="form-formisch-checkbox-responses"
                    [checked]="model().responses"
                    disabled
                  />
                  <label lkFieldLabel for="form-formisch-checkbox-responses" class="font-normal">
                    Push notifications
                  </label>
                </lk-field>
              </lk-field-group>
            </fieldset>

            <lk-field-separator />

            <lk-field-group>
              <fieldset lkFieldSet>
                <legend lkFieldLegend variant="label">Tasks</legend>
                <p lkFieldDescription>Get notified when tasks you've created have updates.</p>
                <lk-field-group data-slot="checkbox-group">
                  @for (task of tasks; track task.id) {
                    <lk-field
                      orientation="horizontal"
                      [invalid]="sf.tasks().touched() && sf.tasks().invalid()"
                    >
                      <lk-checkbox
                        [id]="'form-formisch-checkbox-' + task.id"
                        [checked]="model().tasks.includes(task.id)"
                        (checkedChange)="toggleTask(task.id, $event)"
                      />
                      <label
                        lkFieldLabel
                        [for]="'form-formisch-checkbox-' + task.id"
                        class="font-normal"
                      >
                        {{ task.label }}
                      </label>
                    </lk-field>
                  }
                </lk-field-group>
              </fieldset>
              @if (sf.tasks().touched() && sf.tasks().invalid()) {
                <lk-field-error [errors]="sf.tasks().errors()" />
              }
            </lk-field-group>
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
        <lk-field orientation="horizontal">
          <button lkButton type="button" variant="outline" (click)="onReset()">Reset</button>
          <button lkButton type="submit" form="form-formisch-checkbox">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormFormischCheckboxComponent {
  protected readonly tasks = [
    { id: 'push', label: 'Push notifications' },
    { id: 'email', label: 'Email notifications' },
  ] as const;

  readonly model = signal({ responses: true, tasks: [] as string[] });
  readonly sf = form(this.model, (p) => {
    validate(p.tasks, ({ value }) =>
      value().length >= 1
        ? null
        : { kind: 'minOne', message: 'Please select at least one notification type.' },
    );
  });
  readonly submittedData = signal<{ responses: boolean; tasks: string[] } | null>(null);

  toggleTask(id: string, checked: boolean): void {
    this.sf.tasks().markAsTouched();
    this.model.update((m) => ({
      ...m,
      tasks: checked
        ? m.tasks.includes(id)
          ? m.tasks
          : [...m.tasks, id]
        : m.tasks.filter((t) => t !== id),
    }));
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sf.tasks().markAsTouched();
    if (this.sf().invalid()) return;
    this.submittedData.set({ ...this.model() });
  }

  onReset(): void {
    this.model.set({ responses: true, tasks: [] });
    this.sf().reset();
    this.submittedData.set(null);
  }
}
