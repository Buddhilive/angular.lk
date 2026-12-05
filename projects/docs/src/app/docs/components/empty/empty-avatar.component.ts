import { Component } from '@angular/core';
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
} from 'lk';

@Component({
  selector: 'app-empty-avatar',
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
  ],
  template: `
    <lk-empty>
      <lk-empty-header>
        <lk-empty-media variant="default">
          <lk-avatar class="size-12">
            <img
              lkAvatarImage
              src="https://github.com/shadcn.png"
              alt="User avatar"
              class="grayscale"
            />
            <lk-avatar-fallback>LR</lk-avatar-fallback>
          </lk-avatar>
        </lk-empty-media>
        <lk-empty-title>User Offline</lk-empty-title>
        <lk-empty-description>
          This user is currently offline. You can leave a message to notify them or try again later.
        </lk-empty-description>
      </lk-empty-header>
      <lk-empty-content>
        <button lkButton type="button" size="sm">Leave Message</button>
      </lk-empty-content>
    </lk-empty>
  `,
})
export class EmptyAvatarComponent {}
