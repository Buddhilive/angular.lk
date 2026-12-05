import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ButtonAsChildComponent } from './button-as-child.component';
import { ButtonDefaultComponent } from './button-default.component';
import { ButtonDemoComponent } from './button-demo.component';
import { ButtonDestructiveComponent } from './button-destructive.component';
import { ButtonGhostComponent } from './button-ghost.component';
import { ButtonIconComponent } from './button-icon.component';
import { ButtonLinkComponent } from './button-link.component';
import { ButtonLoadingComponent } from './button-loading.component';
import { ButtonOutlineComponent } from './button-outline.component';
import { ButtonRoundedComponent } from './button-rounded.component';
import { ButtonSecondaryComponent } from './button-secondary.component';
import { ButtonSizeComponent } from './button-size.component';
import { ButtonWithIconComponent } from './button-with-icon.component';

const ButtonPage: NgDocPage = {
  title: 'Button',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 3,
  demos: {
    ButtonDemoComponent,
    ButtonSizeComponent,
    ButtonDefaultComponent,
    ButtonOutlineComponent,
    ButtonSecondaryComponent,
    ButtonGhostComponent,
    ButtonDestructiveComponent,
    ButtonLinkComponent,
    ButtonIconComponent,
    ButtonWithIconComponent,
    ButtonRoundedComponent,
    ButtonLoadingComponent,
    ButtonAsChildComponent,
  },
};

export default ButtonPage;
