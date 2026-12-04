import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { AlertDialogDemoComponent } from './alert-dialog-demo.component';

const AlertDialogPage: NgDocPage = {
  title: 'Alert Dialog',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 30,
  demos: { AlertDialogDemoComponent },
};

export default AlertDialogPage;
