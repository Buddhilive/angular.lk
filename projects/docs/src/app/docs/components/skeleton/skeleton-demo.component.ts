import { Component } from '@angular/core';
import { LkSkeleton } from 'lk';

@Component({
  selector: 'app-skeleton-demo',
  imports: [LkSkeleton],
  template: `
    <div class="flex items-center space-x-4 rounded-lg border border-border bg-card p-6">
      <lk-skeleton class="size-12 rounded-full" />
      <div class="space-y-2">
        <lk-skeleton class="h-4 w-56" />
        <lk-skeleton class="h-4 w-44" />
      </div>
    </div>
  `,
})
export class SkeletonDemoComponent {}
