import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { EnvironmentVariablesDemoComponent } from './environment-variables-demo.component';

const EnvironmentVariablesPage: NgDocPage = {
  title: 'Environment Variables',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 34,
  demos: { EnvironmentVariablesDemoComponent },
};

export default EnvironmentVariablesPage;
