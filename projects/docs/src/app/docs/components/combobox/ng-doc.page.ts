import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ComboboxDemoComponent } from './combobox-demo.component';
import { ComboboxDropdownMenuComponent } from './combobox-dropdown-menu.component';
import { ComboboxPopoverComponent } from './combobox-popover.component';
import { ComboboxResponsiveComponent } from './combobox-responsive.component';

const ComboboxPage: NgDocPage = {
  title: 'Combobox',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 15,
  demos: {
    ComboboxDemoComponent,
    ComboboxPopoverComponent,
    ComboboxDropdownMenuComponent,
    ComboboxResponsiveComponent,
  },
};

export default ComboboxPage;
