import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { CommitDemoComponent } from './commit-demo.component';

const CommitPage: NgDocPage = {
  title: 'Commit',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 10,
  demos: { CommitDemoComponent },
};

export default CommitPage;
