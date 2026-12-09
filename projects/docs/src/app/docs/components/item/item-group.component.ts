import { Component } from '@angular/core';
import { LucidePlus } from '@lucide/angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkButton,
  LkIcon,
  LkItem,
  LkItemActions,
  LkItemContent,
  LkItemDescription,
  LkItemGroup,
  LkItemMedia,
  LkItemSeparator,
  LkItemTitle,
} from 'lk';

const PEOPLE = [
  {
    username: 'shadcn',
    avatar: 'https://github.com/shadcn.png',
    email: 'shadcn@vercel.com',
  },
  {
    username: 'maxleiter',
    avatar: 'https://github.com/maxleiter.png',
    email: 'maxleiter@vercel.com',
  },
  {
    username: 'evilrabbit',
    avatar: 'https://github.com/evilrabbit.png',
    email: 'evilrabbit@vercel.com',
  },
];

@Component({
  selector: 'app-item-group',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkButton,
    LkIcon,
    LkItem,
    LkItemActions,
    LkItemContent,
    LkItemDescription,
    LkItemGroup,
    LkItemMedia,
    LkItemSeparator,
    LkItemTitle,
  ],
  template: `
    <div class="flex w-full max-w-md flex-col gap-6">
      <lk-item-group>
        @for (person of people; track person.username; let last = $last) {
          <lk-item>
            <lk-item-media>
              <lk-avatar>
                <img lkAvatarImage [src]="person.avatar" [alt]="person.username" class="grayscale" />
                <lk-avatar-fallback>{{ person.username.charAt(0) }}</lk-avatar-fallback>
              </lk-avatar>
            </lk-item-media>
            <lk-item-content class="gap-1">
              <lk-item-title>{{ person.username }}</lk-item-title>
              <lk-item-description>{{ person.email }}</lk-item-description>
            </lk-item-content>
            <lk-item-actions>
              <button
                lkButton
                type="button"
                variant="ghost"
                size="icon"
                class="rounded-full"
                [attr.aria-label]="'Add ' + person.username"
              >
                <lk-icon [icon]="plusIcon" size="sm" />
              </button>
            </lk-item-actions>
          </lk-item>
          @if (!last) {
            <lk-item-separator />
          }
        }
      </lk-item-group>
    </div>
  `,
})
export class ItemGroupComponent {
  protected readonly plusIcon = LucidePlus;
  protected readonly people = PEOPLE;
}
