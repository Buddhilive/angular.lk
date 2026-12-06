import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { MicSelectorDemoComponent } from './mic-selector-demo.component';

const MicSelectorPage: NgDocPage = {
  title: 'Mic Selector',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 43,
  demos: { MicSelectorDemoComponent },
};

export default MicSelectorPage;
