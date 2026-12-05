import { Component } from '@angular/core';
import { LkNativeSelect, LkNativeSelectOption, LkNativeSelectWrapper } from 'lk';

@Component({
  selector: 'app-native-select-disabled',
  imports: [LkNativeSelect, LkNativeSelectOption, LkNativeSelectWrapper],
  template: `
    <lk-native-select-wrapper>
      <select lkNativeSelect disabled aria-label="Select priority">
        <option lkNativeSelectOption value="">Select priority</option>
        <option lkNativeSelectOption value="low">Low</option>
        <option lkNativeSelectOption value="medium">Medium</option>
        <option lkNativeSelectOption value="high">High</option>
        <option lkNativeSelectOption value="critical">Critical</option>
      </select>
    </lk-native-select-wrapper>
  `,
})
export class NativeSelectDisabledComponent {}
