import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ModelSelectorDemoComponent } from './model-selector-demo.component';

const ModelSelectorPage: NgDocPage = {
  title: 'Model Selector',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 23,
  demos: { ModelSelectorDemoComponent },
};

export default ModelSelectorPage;
