import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ButtonGroupDemoComponent } from './button-group-demo.component';
import { ButtonGroupDropdownComponent } from './button-group-dropdown.component';
import { ButtonGroupInputGroupComponent } from './button-group-input-group.component';
import { ButtonGroupInputComponent } from './button-group-input.component';
import { ButtonGroupNestedComponent } from './button-group-nested.component';
import { ButtonGroupOrientationComponent } from './button-group-orientation.component';
import { ButtonGroupPopoverComponent } from './button-group-popover.component';
import { ButtonGroupSelectComponent } from './button-group-select.component';
import { ButtonGroupSeparatorComponent } from './button-group-separator.component';
import { ButtonGroupSizeComponent } from './button-group-size.component';
import { ButtonGroupSplitComponent } from './button-group-split.component';

const ButtonGroupPage: NgDocPage = {
  title: 'Button Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 4,
  demos: {
    ButtonGroupDemoComponent,
    ButtonGroupOrientationComponent,
    ButtonGroupSizeComponent,
    ButtonGroupNestedComponent,
    ButtonGroupSeparatorComponent,
    ButtonGroupSplitComponent,
    ButtonGroupInputComponent,
    ButtonGroupInputGroupComponent,
    ButtonGroupDropdownComponent,
    ButtonGroupSelectComponent,
    ButtonGroupPopoverComponent,
  },
};

export default ButtonGroupPage;
