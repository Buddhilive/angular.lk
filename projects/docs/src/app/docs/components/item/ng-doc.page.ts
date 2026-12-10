import { NgDocPage } from '@ng-doc/core';
import ComponentsCategory from '../ng-doc.category';
import { ItemAvatarComponent } from './item-avatar.component';
import { ItemDemoComponent } from './item-demo.component';
import { ItemDropdownComponent } from './item-dropdown.component';
import { ItemGroupComponent } from './item-group.component';
import { ItemHeaderComponent } from './item-header.component';
import { ItemIconComponent } from './item-icon.component';
import { ItemImageComponent } from './item-image.component';
import { ItemLinkComponent } from './item-link.component';
import { ItemSizeComponent } from './item-size.component';
import { ItemVariantComponent } from './item-variant.component';

const ItemPage: NgDocPage = {
  title: 'Item',
  mdFile: './index.md',
  category: ComponentsCategory,
  order: 29,
  demos: {
    ItemDemoComponent,
    ItemVariantComponent,
    ItemSizeComponent,
    ItemIconComponent,
    ItemAvatarComponent,
    ItemImageComponent,
    ItemGroupComponent,
    ItemHeaderComponent,
    ItemLinkComponent,
    ItemDropdownComponent,
  },
};

export default ItemPage;
