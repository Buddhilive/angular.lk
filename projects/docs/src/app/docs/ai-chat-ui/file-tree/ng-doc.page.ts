import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { FileTreeDemoComponent } from './file-tree-demo.component';

const FileTreePage: NgDocPage = {
  title: 'File Tree',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 32,
  demos: { FileTreeDemoComponent },
};

export default FileTreePage;
