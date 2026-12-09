import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SourcesDemoComponent } from './sources-demo.component';

const SourcesPage: NgDocPage = {
  title: 'Sources',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 35,
  demos: { SourcesDemoComponent },
};

export default SourcesPage;
