import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { SpinnerBadgeComponent } from './spinner-badge.component';
import { SpinnerBasicComponent } from './spinner-basic.component';
import { SpinnerButtonComponent } from './spinner-button.component';
import { SpinnerColorComponent } from './spinner-color.component';
import { SpinnerCustomComponent } from './spinner-custom.component';
import { SpinnerDemoComponent } from './spinner-demo.component';
import { SpinnerEmptyComponent } from './spinner-empty.component';
import { SpinnerInputGroupComponent } from './spinner-input-group.component';
import { SpinnerItemComponent } from './spinner-item.component';
import { SpinnerSizeComponent } from './spinner-size.component';

const SpinnerPage: NgDocPage = {
  title: 'Spinner',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 48,
  demos: {
    SpinnerDemoComponent,
    SpinnerBasicComponent,
    SpinnerSizeComponent,
    SpinnerColorComponent,
    SpinnerCustomComponent,
    SpinnerButtonComponent,
    SpinnerBadgeComponent,
    SpinnerInputGroupComponent,
    SpinnerEmptyComponent,
    SpinnerItemComponent,
  },
};

export default SpinnerPage;
