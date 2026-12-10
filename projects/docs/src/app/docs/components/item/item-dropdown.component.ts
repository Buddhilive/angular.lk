import { Component } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkButton,
  LkDropdownMenuContent,
  LkDropdownMenuItem,
  LkDropdownMenuTrigger,
  LkIcon,
  LkItem,
  LkItemContent,
  LkItemDescription,
  LkItemMedia,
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
  selector: 'app-item-dropdown',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkButton,
    LkDropdownMenuContent,
    LkDropdownMenuItem,
    LkDropdownMenuTrigger,
    LkIcon,
    LkItem,
    LkItemContent,
    LkItemDescription,
    LkItemMedia,
    LkItemTitle,
  ],
  template: `
    <div class="flex min-h-64 w-full max-w-md flex-col items-center gap-6">
      <button
        lkButton
        type="button"
        variant="outline"
        size="sm"
        class="w-fit"
        [lkDropdownMenuTrigger]="menu"
      >
        Select
        <lk-icon [icon]="chevronDownIcon" size="sm" />
      </button>
      <ng-template #menu>
        <lk-dropdown-menu-content class="w-72 [--radius:0.65rem]" align="end">
          @for (person of people; track person.username) {
            <button type="button" lkDropdownMenuItem class="p-0">
              <lk-item size="sm" class="w-full p-2">
                <lk-item-media>
                  <lk-avatar class="size-8">
                    <img
                      lkAvatarImage
                      [src]="person.avatar"
                      [alt]="person.username"
                      class="grayscale"
                    />
                    <lk-avatar-fallback>{{ person.username.charAt(0) }}</lk-avatar-fallback>
                  </lk-avatar>
                </lk-item-media>
                <lk-item-content class="gap-0.5">
                  <lk-item-title>{{ person.username }}</lk-item-title>
                  <lk-item-description>{{ person.email }}</lk-item-description>
                </lk-item-content>
              </lk-item>
            </button>
          }
        </lk-dropdown-menu-content>
      </ng-template>
    </div>
  `,
})
export class ItemDropdownComponent {
  protected readonly chevronDownIcon = LucideChevronDown;
  protected readonly people = PEOPLE;
}
