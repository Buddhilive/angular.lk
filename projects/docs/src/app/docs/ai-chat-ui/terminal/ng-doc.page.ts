import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { TerminalDemoComponent } from './terminal-demo.component';

const TerminalPage: NgDocPage = {
  title: 'Terminal',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 25,
  demos: { TerminalDemoComponent },
};

export default TerminalPage;
