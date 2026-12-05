import { Component, signal } from '@angular/core';
import {
  LkField,
  LkFieldDescription,
  LkFieldLabel,
  LkSelect,
  LkSelectContent,
  LkSelectItem,
  LkSelectTrigger,
  LkSelectValue,
} from 'lk';

@Component({
  selector: 'app-field-select',
  imports: [
    LkField,
    LkFieldDescription,
    LkFieldLabel,
    LkSelect,
    LkSelectContent,
    LkSelectItem,
    LkSelectTrigger,
    LkSelectValue,
  ],
  template: `
    <div class="w-full max-w-md">
      <lk-field>
        <label lkFieldLabel for="field-select-department">Department</label>
        <lk-select [(value)]="department">
          <button lkSelectTrigger id="field-select-department" aria-label="Department">
            <lk-select-value placeholder="Choose department" />
          </button>
          <lk-select-content>
            <lk-select-item value="engineering">Engineering</lk-select-item>
            <lk-select-item value="design">Design</lk-select-item>
            <lk-select-item value="marketing">Marketing</lk-select-item>
            <lk-select-item value="sales">Sales</lk-select-item>
            <lk-select-item value="support">Customer Support</lk-select-item>
            <lk-select-item value="hr">Human Resources</lk-select-item>
            <lk-select-item value="finance">Finance</lk-select-item>
            <lk-select-item value="operations">Operations</lk-select-item>
          </lk-select-content>
        </lk-select>
        <p lkFieldDescription>Select your department or area of work.</p>
      </lk-field>
    </div>
  `,
})
export class FieldSelectComponent {
  readonly department = signal<string | null>(null);
}
