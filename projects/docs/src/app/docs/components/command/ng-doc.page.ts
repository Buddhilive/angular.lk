import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CommandDemoComponent } from './command-demo.component';
import { CommandDialogComponent } from './command-dialog.component';

const CommandPage: NgDocPage = {
  title: 'Command',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 16,
  demos: { CommandDemoComponent, CommandDialogComponent },
};

export default CommandPage;
