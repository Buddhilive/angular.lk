import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ToolDemoComponent } from './tool-demo.component';

const ToolPage: NgDocPage = {
  title: 'Tool',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 43,
  demos: { ToolDemoComponent },
};

export default ToolPage;
