import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { NavigationMenuDemoComponent } from './navigation-menu-demo.component';

const NavigationMenuPage: NgDocPage = {
  title: 'Navigation Menu',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 45,
  demos: { NavigationMenuDemoComponent },
};

export default NavigationMenuPage;
