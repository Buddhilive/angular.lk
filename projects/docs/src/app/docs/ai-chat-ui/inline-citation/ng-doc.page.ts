import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { InlineCitationDemoComponent } from './inline-citation-demo.component';

const InlineCitationPage: NgDocPage = {
  title: 'Inline Citation',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 38,
  demos: { InlineCitationDemoComponent },
};

export default InlineCitationPage;
