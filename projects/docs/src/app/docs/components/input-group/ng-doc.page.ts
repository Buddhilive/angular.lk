import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { InputGroupButtonComponent } from './input-group-button.component';
import { InputGroupButtonGroupComponent } from './input-group-button-group.component';
import { InputGroupCustomComponent } from './input-group-custom.component';
import { InputGroupDemoComponent } from './input-group-demo.component';
import { InputGroupDropdownComponent } from './input-group-dropdown.component';
import { InputGroupIconComponent } from './input-group-icon.component';
import { InputGroupLabelComponent } from './input-group-label.component';
import { InputGroupSpinnerComponent } from './input-group-spinner.component';
import { InputGroupTextComponent } from './input-group-text.component';
import { InputGroupTextareaComponent } from './input-group-textarea.component';
import { InputGroupTooltipComponent } from './input-group-tooltip.component';

const InputGroupPage: NgDocPage = {
  title: 'Input Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 27,
  demos: {
    InputGroupDemoComponent,
    InputGroupIconComponent,
    InputGroupTextComponent,
    InputGroupButtonComponent,
    InputGroupTooltipComponent,
    InputGroupTextareaComponent,
    InputGroupSpinnerComponent,
    InputGroupLabelComponent,
    InputGroupDropdownComponent,
    InputGroupButtonGroupComponent,
    InputGroupCustomComponent,
  },
};

export default InputGroupPage;
