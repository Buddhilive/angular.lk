import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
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

function minOneSelected(control: AbstractControl<string[]>): ValidationErrors | null {
  return control.value.length > 0 ? null : { required: true };
}

@Component({
  selector: 'app-form-rhf-checkbox',
  imports: [
    JsonPipe,
    ReactiveFormsModule,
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
        <form id="form-rhf-checkbox" [formGroup]="form" (ngSubmit)="onSubmit()">
          <lk-field-group>
            <fieldset lkFieldSet>
              <legend lkFieldLegend variant="label">Responses</legend>
              <p lkFieldDescription>
                Get notified for requests that take time, like research or image generation.
              </p>
              <lk-field-group data-slot="checkbox-group">
                <lk-field orientation="horizontal">
                  <lk-checkbox id="form-rhf-checkbox-responses" formControlName="responses" />
                  <label lkFieldLabel for="form-rhf-checkbox-responses" class="font-normal">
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
                    <lk-field orientation="horizontal" [invalid]="isTasksInvalid()">
                      <lk-checkbox
                        [id]="'form-rhf-checkbox-' + task.id"
                        [checked]="form.controls.tasks.value.includes(task.id)"
                        (checkedChange)="toggleTask(task.id, $event)"
                      />
                      <label
                        lkFieldLabel
                        [for]="'form-rhf-checkbox-' + task.id"
                        class="font-normal"
                      >
                        {{ task.label }}
                      </label>
                    </lk-field>
                  }
                </lk-field-group>
              </fieldset>
              @if (isTasksInvalid()) {
                <lk-field-error>Please select at least one notification type.</lk-field-error>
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
          <button lkButton type="submit" form="form-rhf-checkbox">Save</button>
        </lk-field>
      </lk-card-footer>
    </lk-card>
  `,
})
export class FormRhfCheckboxComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly tasks = [
    { id: 'push', label: 'Push notifications' },
    { id: 'email', label: 'Email notifications' },
  ] as const;

  readonly form = this.fb.nonNullable.group({
    responses: [{ value: true, disabled: true }],
    tasks: [[] as string[], [minOneSelected]],
  });

  readonly submittedData = signal<{ responses: boolean; tasks: string[] } | null>(null);

  isTasksInvalid(): boolean {
    const c = this.form.controls.tasks;
    return c.invalid && (c.touched || c.dirty);
  }

  toggleTask(id: string, checked: boolean): void {
    const current = this.form.controls.tasks.value;
    const next = checked
      ? current.includes(id)
        ? current
        : [...current, id]
      : current.filter((item) => item !== id);
    this.form.controls.tasks.setValue(next);
    this.form.controls.tasks.markAsDirty();
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.submittedData.set(this.form.getRawValue());
  }

  onReset(): void {
    this.form.reset({ responses: true, tasks: [] });
    this.submittedData.set(null);
  }
}
