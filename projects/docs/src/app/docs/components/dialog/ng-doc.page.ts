import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { DialogDemoComponent } from './dialog-demo.component';
import { DialogCloseButtonComponent } from './dialog-close-button.component';

const DialogPage: NgDocPage = {
  title: 'Dialog',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 18,
  demos: { DialogDemoComponent, DialogCloseButtonComponent },
};

export default DialogPage;
