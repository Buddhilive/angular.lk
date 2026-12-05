import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { InputDemoComponent } from './input-demo.component';
import { InputDisabledComponent } from './input-disabled.component';
import { InputFileComponent } from './input-file.component';
import { InputWithButtonComponent } from './input-with-button.component';
import { InputWithLabelComponent } from './input-with-label.component';
import { InputWithTextComponent } from './input-with-text.component';

const InputPage: NgDocPage = {
  title: 'Input',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 13,
  demos: {
    InputDemoComponent,
    InputFileComponent,
    InputDisabledComponent,
    InputWithLabelComponent,
    InputWithButtonComponent,
    InputWithTextComponent,
  },
};

export default InputPage;
