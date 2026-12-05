import { Component } from '@angular/core';
import { LkNativeSelect, LkNativeSelectOption, LkNativeSelectWrapper } from 'lk';

@Component({
  selector: 'app-native-select-invalid',
  imports: [LkNativeSelect, LkNativeSelectOption, LkNativeSelectWrapper],
  template: `
    <lk-native-select-wrapper>
      <select lkNativeSelect aria-invalid="true" aria-label="Select role">
        <option lkNativeSelectOption value="">Select role</option>
        <option lkNativeSelectOption value="admin">Admin</option>
        <option lkNativeSelectOption value="editor">Editor</option>
        <option lkNativeSelectOption value="viewer">Viewer</option>
        <option lkNativeSelectOption value="guest">Guest</option>
      </select>
    </lk-native-select-wrapper>
  `,
})
export class NativeSelectInvalidComponent {}
