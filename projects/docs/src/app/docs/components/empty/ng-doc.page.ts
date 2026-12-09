import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { EmptyAvatarComponent } from './empty-avatar.component';
import { EmptyAvatarGroupComponent } from './empty-avatar-group.component';
import { EmptyBackgroundComponent } from './empty-background.component';
import { EmptyDemoComponent } from './empty-demo.component';
import { EmptyIconComponent } from './empty-icon.component';
import { EmptyInputGroupComponent } from './empty-input-group.component';
import { EmptyOutlineComponent } from './empty-outline.component';

const EmptyPage: NgDocPage = {
  title: 'Empty',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 22,
  demos: {
    EmptyDemoComponent,
    EmptyOutlineComponent,
    EmptyBackgroundComponent,
    EmptyAvatarComponent,
    EmptyAvatarGroupComponent,
    EmptyIconComponent,
    EmptyInputGroupComponent,
  },
};

export default EmptyPage;
