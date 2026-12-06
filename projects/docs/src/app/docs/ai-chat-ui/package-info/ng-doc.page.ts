import { NgDocPage } from '@ng-doc/core';
import AiChatUiCategory from '../ng-doc.category';
import { PackageInfoDemoComponent } from './package-info-demo.component';

const PackageInfoPage: NgDocPage = {
  title: 'Package Info',
  mdFile: './index.md',
  category: AiChatUiCategory,
  order: 35,
  demos: { PackageInfoDemoComponent },
};

export default PackageInfoPage;
