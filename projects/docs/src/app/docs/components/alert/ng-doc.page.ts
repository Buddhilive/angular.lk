import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { AlertDemoComponent } from './alert-demo.component';
import { AlertDestructiveComponent } from './alert-destructive.component';

const AlertPage: NgDocPage = {
  title: 'Alert',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 27,
  demos: { AlertDemoComponent, AlertDestructiveComponent },
};

export default AlertPage;
