import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ChainOfThoughtDemoComponent } from './chain-of-thought-demo.component';

const ChainOfThoughtPage: NgDocPage = {
  title: 'Chain of Thought',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 15,
  demos: { ChainOfThoughtDemoComponent },
};

export default ChainOfThoughtPage;
