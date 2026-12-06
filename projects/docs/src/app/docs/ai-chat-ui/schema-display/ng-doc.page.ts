import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { SchemaDisplayDemoComponent } from './schema-display-demo.component';

const SchemaDisplayPage: NgDocPage = {
  title: 'Schema Display',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 33,
  demos: { SchemaDisplayDemoComponent },
};

export default SchemaDisplayPage;
