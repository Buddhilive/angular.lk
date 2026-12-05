import { Component } from '@angular/core';
import {
  LkItem,
  LkItemContent,
  LkItemDescription,
  LkItemGroup,
  LkItemHeader,
  LkItemTitle,
} from 'lk';

const MODELS = [
  {
    name: 'v0-1.5-sm',
    description: 'Everyday tasks and UI generation.',
    image:
      'https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop',
  },
  {
    name: 'v0-1.5-lg',
    description: 'Advanced thinking or reasoning.',
    image:
      'https://images.unsplash.com/photo-1610280777472-54133d004c8c?q=80&w=640&auto=format&fit=crop',
  },
  {
    name: 'v0-2.0-mini',
    description: 'Open Source model for everyone.',
    image:
      'https://images.unsplash.com/photo-1602146057681-08560aee8cde?q=80&w=640&auto=format&fit=crop',
  },
];

@Component({
  selector: 'app-item-header',
  imports: [LkItem, LkItemContent, LkItemDescription, LkItemGroup, LkItemHeader, LkItemTitle],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-6">
      <lk-item-group class="grid grid-cols-3 gap-4">
        @for (model of models; track model.name) {
          <lk-item variant="outline">
            <lk-item-header>
              <img
                [src]="model.image"
                [alt]="model.name"
                width="128"
                height="128"
                class="aspect-square w-full rounded-sm object-cover"
              />
            </lk-item-header>
            <lk-item-content>
              <lk-item-title>{{ model.name }}</lk-item-title>
              <lk-item-description>{{ model.description }}</lk-item-description>
            </lk-item-content>
          </lk-item>
        }
      </lk-item-group>
    </div>
  `,
})
export class ItemHeaderComponent {
  protected readonly models = MODELS;
}
