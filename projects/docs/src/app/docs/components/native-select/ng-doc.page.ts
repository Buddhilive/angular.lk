import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { NativeSelectDemoComponent } from './native-select-demo.component';
import { NativeSelectDisabledComponent } from './native-select-disabled.component';
import { NativeSelectGroupsComponent } from './native-select-groups.component';
import { NativeSelectInvalidComponent } from './native-select-invalid.component';

const NativeSelectPage: NgDocPage = {
  title: 'Native Select',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 20,
  demos: {
    NativeSelectDemoComponent,
    NativeSelectGroupsComponent,
    NativeSelectDisabledComponent,
    NativeSelectInvalidComponent,
  },
};

export default NativeSelectPage;
