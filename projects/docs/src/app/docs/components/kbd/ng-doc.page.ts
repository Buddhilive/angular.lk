import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { KbdButtonComponent } from './kbd-button.component';
import { KbdDemoComponent } from './kbd-demo.component';
import { KbdGroupComponent } from './kbd-group.component';
import { KbdInputGroupComponent } from './kbd-input-group.component';
import { KbdTooltipComponent } from './kbd-tooltip.component';

const KbdPage: NgDocPage = {
  title: 'Kbd',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 30,
  demos: {
    KbdDemoComponent,
    KbdGroupComponent,
    KbdButtonComponent,
    KbdTooltipComponent,
    KbdInputGroupComponent,
  },
};

export default KbdPage;
