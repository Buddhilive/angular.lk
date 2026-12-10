import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { FieldCheckboxComponent } from './field-checkbox.component';
import { FieldChoiceCardComponent } from './field-choice-card.component';
import { FieldDemoComponent } from './field-demo.component';
import { FieldFieldsetComponent } from './field-fieldset.component';
import { FieldGroupComponent } from './field-group.component';
import { FieldInputComponent } from './field-input.component';
import { FieldRadioComponent } from './field-radio.component';
import { FieldResponsiveComponent } from './field-responsive.component';
import { FieldSelectComponent } from './field-select.component';
import { FieldSliderComponent } from './field-slider.component';
import { FieldSwitchComponent } from './field-switch.component';
import { FieldTextareaComponent } from './field-textarea.component';

const FieldPage: NgDocPage = {
  title: 'Field',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 23,
  demos: {
    FieldDemoComponent,
    FieldInputComponent,
    FieldTextareaComponent,
    FieldSelectComponent,
    FieldSliderComponent,
    FieldFieldsetComponent,
    FieldCheckboxComponent,
    FieldRadioComponent,
    FieldSwitchComponent,
    FieldChoiceCardComponent,
    FieldGroupComponent,
    FieldResponsiveComponent,
  },
};

export default FieldPage;
