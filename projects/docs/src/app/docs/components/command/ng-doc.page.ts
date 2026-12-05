import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { CommandDemoComponent } from './command-demo.component';

const CommandPage: NgDocPage = {
  title: 'Command',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 54,
  demos: { CommandDemoComponent },
};

export default CommandPage;
