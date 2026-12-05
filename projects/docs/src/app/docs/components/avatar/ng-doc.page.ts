import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { AvatarDemoComponent } from './avatar-demo.component';

const AvatarPage: NgDocPage = {
  title: 'Avatar',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 49,
  demos: { AvatarDemoComponent },
};

export default AvatarPage;
