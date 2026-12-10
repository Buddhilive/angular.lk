import { Component } from '@angular/core';
import { LucidePlus } from '@lucide/angular';
import {
  LkAvatar,
  LkAvatarFallback,
  LkAvatarImage,
  LkButton,
  LkEmpty,
  LkEmptyContent,
  LkEmptyDescription,
  LkEmptyHeader,
  LkEmptyMedia,
  LkEmptyTitle,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-empty-avatar-group',
  imports: [
    LkAvatar,
    LkAvatarFallback,
    LkAvatarImage,
    LkButton,
    LkEmpty,
    LkEmptyContent,
    LkEmptyDescription,
    LkEmptyHeader,
    LkEmptyMedia,
    LkEmptyTitle,
    LkIcon,
  ],
  template: `
    <lk-empty>
      <lk-empty-header>
        <lk-empty-media>
          <div
            class="flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale"
          >
            <lk-avatar>
              <img lkAvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <lk-avatar-fallback>CN</lk-avatar-fallback>
            </lk-avatar>
            <lk-avatar>
              <img lkAvatarImage src="https://github.com/maxleiter.png" alt="@maxleiter" />
              <lk-avatar-fallback>LR</lk-avatar-fallback>
            </lk-avatar>
            <lk-avatar>
              <img lkAvatarImage src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
              <lk-avatar-fallback>ER</lk-avatar-fallback>
            </lk-avatar>
          </div>
        </lk-empty-media>
        <lk-empty-title>No Team Members</lk-empty-title>
        <lk-empty-description>
          Invite your team to collaborate on this project.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <button lkButton type="button" size="sm">
          <lk-icon [icon]="plusIcon" size="sm" />
          Invite Members
        </button>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class EmptyAvatarGroupComponent {
  protected readonly plusIcon = LucidePlus;
}
