import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { TextareaDemoComponent } from './textarea-demo.component';
import { TextareaDisabledComponent } from './textarea-disabled.component';
import { TextareaWithButtonComponent } from './textarea-with-button.component';
import { TextareaWithLabelComponent } from './textarea-with-label.component';
import { TextareaWithTextComponent } from './textarea-with-text.component';

const TextareaPage: NgDocPage = {
  title: 'Textarea',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 16,
  demos: {
    TextareaDemoComponent,
    TextareaDisabledComponent,
    TextareaWithLabelComponent,
    TextareaWithTextComponent,
    TextareaWithButtonComponent,
  },
};

export default TextareaPage;
