import { Component } from '@angular/core';
import { LkSkeleton } from 'lk';

@Component({
  selector: 'app-skeleton-card',
  imports: [LkSkeleton],
  template: `
    <div class="flex flex-col space-y-3">
      <lk-skeleton class="h-[125px] w-[250px] rounded-xl" />
      <div class="space-y-2">
        <lk-skeleton class="h-4 w-[250px]" />
        <lk-skeleton class="h-4 w-[200px]" />
      </div>
    </div>
  `,
})
export class SkeletonCardComponent {}
