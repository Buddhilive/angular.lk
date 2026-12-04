import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { TextareaDemoComponent } from './textarea-demo.component';

const TextareaPage: NgDocPage = {
  title: 'Textarea',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 16,
  demos: { TextareaDemoComponent },
};

export default TextareaPage;
