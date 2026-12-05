import { Component } from '@angular/core';
import {
  LkLabel,
  LkNativeSelect,
  LkNativeSelectOptGroup,
  LkNativeSelectOption,
  LkNativeSelectWrapper,
} from 'lk';

@Component({
  selector: 'app-native-select-demo',
  imports: [
    LkLabel,
    LkNativeSelect,
    LkNativeSelectOptGroup,
    LkNativeSelectOption,
    LkNativeSelectWrapper,
  ],
  template: `
    <div class="grid max-w-xs gap-3 rounded-lg border border-border bg-card p-6">
      <label lkLabel for="demo-native-select">Role</label>
      <lk-native-select-wrapper>
        <select lkNativeSelect id="demo-native-select">
          <option lkNativeSelectOption value="">Select a role</option>
          <optgroup lkNativeSelectOptGroup label="Engineering">
            <option lkNativeSelectOption value="fe">Frontend</option>
            <option lkNativeSelectOption value="be">Backend</option>
          </optgroup>
        </select>
      </lk-native-select-wrapper>
    </div>
  `,
})
export class NativeSelectDemoComponent {}
