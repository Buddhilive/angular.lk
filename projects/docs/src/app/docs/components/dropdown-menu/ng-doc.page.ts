import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { DropdownMenuCheckboxesComponent } from './dropdown-menu-checkboxes.component';
import { DropdownMenuDemoComponent } from './dropdown-menu-demo.component';
import { DropdownMenuDialogComponent } from './dropdown-menu-dialog.component';
import { DropdownMenuRadioGroupComponent } from './dropdown-menu-radio-group.component';

const DropdownMenuPage: NgDocPage = {
  title: 'Dropdown Menu',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 21,
  demos: {
    DropdownMenuDemoComponent,
    DropdownMenuCheckboxesComponent,
    DropdownMenuRadioGroupComponent,
    DropdownMenuDialogComponent,
  },
};

export default DropdownMenuPage;
