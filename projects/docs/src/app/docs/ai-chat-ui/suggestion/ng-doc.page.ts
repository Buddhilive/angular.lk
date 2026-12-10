import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SuggestionDemoComponent } from './suggestion-demo.component';

const SuggestionPage: NgDocPage = {
  title: 'Suggestion',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 39,
  demos: { SuggestionDemoComponent },
};

export default SuggestionPage;
