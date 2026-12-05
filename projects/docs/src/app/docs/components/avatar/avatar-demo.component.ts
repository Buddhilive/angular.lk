import { Component } from '@angular/core';
import {
  LkAvatar,
  LkAvatarBadge,
  LkAvatarFallback,
  LkAvatarGroup,
  LkAvatarGroupCount,
  LkAvatarImage,
} from 'lk';

@Component({
  selector: 'app-avatar-demo',
  imports: [
    LkAvatar,
    LkAvatarImage,
    LkAvatarFallback,
    LkAvatarBadge,
    LkAvatarGroup,
    LkAvatarGroupCount,
  ],
  template: `
    <div class="flex flex-wrap items-center gap-6 rounded-lg border border-border bg-card p-6">
      <lk-avatar size="sm">
        <img lkAvatarImage src="https://github.com/shadcn.png" alt="Shadcn" />
        <lk-avatar-fallback>CN</lk-avatar-fallback>
      </lk-avatar>
      <lk-avatar>
        <img lkAvatarImage src="https://github.com/shadcn.png" alt="Shadcn" />
        <lk-avatar-fallback>CN</lk-avatar-fallback>
        <lk-avatar-badge />
      </lk-avatar>
      <lk-avatar size="lg">
        <lk-avatar-fallback>AL</lk-avatar-fallback>
      </lk-avatar>
      <lk-avatar-group>
        <lk-avatar><lk-avatar-fallback>A</lk-avatar-fallback></lk-avatar>
        <lk-avatar><lk-avatar-fallback>B</lk-avatar-fallback></lk-avatar>
        <lk-avatar><lk-avatar-fallback>C</lk-avatar-fallback></lk-avatar>
        <lk-avatar-group-count>+3</lk-avatar-group-count>
      </lk-avatar-group>
    </div>
  `,
})
export class AvatarDemoComponent {}
