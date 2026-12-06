import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { JsxPreviewDemoComponent } from './jsx-preview-demo.component';

const JsxPreviewPage: NgDocPage = {
  title: 'JSX Preview',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 31,
  demos: { JsxPreviewDemoComponent },
};

export default JsxPreviewPage;
