import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { ArtifactDemoComponent } from './artifact-demo.component';

const ArtifactPage: NgDocPage = {
  title: 'Artifact',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 28,
  demos: { ArtifactDemoComponent },
};

export default ArtifactPage;
