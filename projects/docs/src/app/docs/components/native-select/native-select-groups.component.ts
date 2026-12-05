import { Component } from '@angular/core';
import {
  LkNativeSelect,
  LkNativeSelectOptGroup,
  LkNativeSelectOption,
  LkNativeSelectWrapper,
} from 'lk';

@Component({
  selector: 'app-native-select-groups',
  imports: [LkNativeSelect, LkNativeSelectOptGroup, LkNativeSelectOption, LkNativeSelectWrapper],
  template: `
    <lk-native-select-wrapper>
      <select lkNativeSelect aria-label="Select department">
        <option lkNativeSelectOption value="">Select department</option>
        <optgroup lkNativeSelectOptGroup label="Engineering">
          <option lkNativeSelectOption value="frontend">Frontend</option>
          <option lkNativeSelectOption value="backend">Backend</option>
          <option lkNativeSelectOption value="devops">DevOps</option>
        </optgroup>
        <optgroup lkNativeSelectOptGroup label="Sales">
          <option lkNativeSelectOption value="sales-rep">Sales Rep</option>
          <option lkNativeSelectOption value="account-manager">Account Manager</option>
          <option lkNativeSelectOption value="sales-director">Sales Director</option>
        </optgroup>
        <optgroup lkNativeSelectOptGroup label="Operations">
          <option lkNativeSelectOption value="support">Customer Support</option>
          <option lkNativeSelectOption value="product-manager">Product Manager</option>
          <option lkNativeSelectOption value="ops-manager">Operations Manager</option>
        </optgroup>
      </select>
    </lk-native-select-wrapper>
  `,
})
export class NativeSelectGroupsComponent {}
