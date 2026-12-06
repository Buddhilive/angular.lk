import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { TraceDemoComponent } from './trace-demo.component';

const TracePage: NgDocPage = {
  title: 'Trace',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 13,
  demos: { TraceDemoComponent },
};

export default TracePage;
