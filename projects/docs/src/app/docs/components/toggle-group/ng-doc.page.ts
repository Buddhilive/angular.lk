import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ToggleGroupDemoComponent } from './toggle-group-demo.component';
import { ToggleGroupDisabledComponent } from './toggle-group-disabled.component';
import { ToggleGroupLgComponent } from './toggle-group-lg.component';
import { ToggleGroupOutlineComponent } from './toggle-group-outline.component';
import { ToggleGroupSingleComponent } from './toggle-group-single.component';
import { ToggleGroupSmComponent } from './toggle-group-sm.component';
import { ToggleGroupSpacingComponent } from './toggle-group-spacing.component';

const ToggleGroupPage: NgDocPage = {
  title: 'Toggle Group',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 24,
  demos: {
    ToggleGroupDemoComponent,
    ToggleGroupOutlineComponent,
    ToggleGroupSingleComponent,
    ToggleGroupSmComponent,
    ToggleGroupLgComponent,
    ToggleGroupDisabledComponent,
    ToggleGroupSpacingComponent,
  },
};

export default ToggleGroupPage;
