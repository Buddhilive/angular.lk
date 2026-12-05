import { Component, signal } from '@angular/core';
import {
  LkCombobox,
  LkComboboxContent,
  LkComboboxEmpty,
  LkComboboxGroup,
  LkComboboxInput,
  LkComboboxItem,
  LkComboboxList,
  type ComboboxValue,
} from 'lk';

@Component({
  selector: 'app-combobox-demo',
  imports: [
    LkCombobox,
    LkComboboxInput,
    LkComboboxContent,
    LkComboboxList,
    LkComboboxGroup,
    LkComboboxItem,
    LkComboboxEmpty,
  ],
  template: `
    <div class="w-full max-w-xs rounded-lg border border-border bg-card p-6">
      <lk-combobox [(value)]="framework">
        <lk-combobox-input placeholder="Select framework..." [showClear]="true" />
        <lk-combobox-content>
          <lk-combobox-list>
            <lk-combobox-empty>No framework found.</lk-combobox-empty>
            <lk-combobox-group label="Frameworks">
              <lk-combobox-item value="angular">Angular</lk-combobox-item>
              <lk-combobox-item value="svelte">Svelte</lk-combobox-item>
              <lk-combobox-item value="vue">Vue</lk-combobox-item>
              <lk-combobox-item value="solid">SolidJS</lk-combobox-item>
            </lk-combobox-group>
          </lk-combobox-list>
        </lk-combobox-content>
      </lk-combobox>
    </div>
  `,
})
export class ComboboxDemoComponent {
  protected readonly framework = signal<ComboboxValue>(null);
}
