import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SandboxDemoComponent } from './sandbox-demo.component';

const SandboxPage: NgDocPage = {
  title: 'Sandbox',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 31,
  demos: { SandboxDemoComponent },
};

export default SandboxPage;
