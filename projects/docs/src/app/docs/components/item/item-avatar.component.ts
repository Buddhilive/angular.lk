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
  LkItemMedia,
  LkItemTitle,
} from 'lk';

@Component({
  selector: 'app-item-avatar',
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
    LkItemMedia,
    LkItemTitle,
  ],
  template: `
    <div class="flex w-full max-w-lg flex-col gap-6">
      <lk-item variant="outline">
        <lk-item-media>
          <lk-avatar class="size-10">
            <img lkAvatarImage src="https://github.com/evilrabbit.png" alt="Evil Rabbit" />
            <lk-avatar-fallback>ER</lk-avatar-fallback>
          </lk-avatar>
        </lk-item-media>
        <lk-item-content>
          <lk-item-title>Evil Rabbit</lk-item-title>
          <lk-item-description>Last seen 5 months ago</lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button
            lkButton
            type="button"
            size="icon-sm"
            variant="outline"
            class="rounded-full"
            aria-label="Invite"
          >
            <lk-icon [icon]="plusIcon" size="sm" />
          </button>
        </lk-item-actions>
      </lk-item>
      <lk-item variant="outline">
        <lk-item-media>
          <div
            class="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale"
          >
            <lk-avatar class="hidden sm:flex">
              <img lkAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <lk-avatar-fallback>CN</lk-avatar-fallback>
            </lk-avatar>
            <lk-avatar class="hidden sm:flex">
              <img lkAvatarImage src="https://github.com/maxleiter.png" alt="@maxleiter" />
              <lk-avatar-fallback>LR</lk-avatar-fallback>
            </lk-avatar>
            <lk-avatar>
              <img lkAvatarImage src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
              <lk-avatar-fallback>ER</lk-avatar-fallback>
            </lk-avatar>
          </div>
        </lk-item-media>
        <lk-item-content>
          <lk-item-title>No Team Members</lk-item-title>
          <lk-item-description>
            Invite your team to collaborate on this project.
          </lk-item-description>
        </lk-item-content>
        <lk-item-actions>
          <button lkButton type="button" size="sm" variant="outline">Invite</button>
        </lk-item-actions>
      </lk-item>
    </div>
  `,
})
export class ItemAvatarComponent {
  protected readonly plusIcon = LucidePlus;
}
