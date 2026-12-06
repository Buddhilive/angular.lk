import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { TestResultsDemoComponent } from './test-results-demo.component';

const TestResultsPage: NgDocPage = {
  title: 'Test Results',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 27,
  demos: { TestResultsDemoComponent },
};

export default TestResultsPage;
