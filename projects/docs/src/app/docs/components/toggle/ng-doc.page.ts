import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ToggleDemoComponent } from './toggle-demo.component';
import { ToggleDisabledComponent } from './toggle-disabled.component';
import { ToggleLgComponent } from './toggle-lg.component';
import { ToggleOutlineComponent } from './toggle-outline.component';
import { ToggleSmComponent } from './toggle-sm.component';
import { ToggleWithTextComponent } from './toggle-with-text.component';

const TogglePage: NgDocPage = {
  title: 'Toggle',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 53,
  demos: {
    ToggleDemoComponent,
    ToggleOutlineComponent,
    ToggleWithTextComponent,
    ToggleSmComponent,
    ToggleLgComponent,
    ToggleDisabledComponent,
  },
};

export default TogglePage;
