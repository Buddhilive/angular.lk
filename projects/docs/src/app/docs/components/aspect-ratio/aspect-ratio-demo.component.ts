import { Component } from '@angular/core';
import { LkAspectRatio } from 'lk';

@Component({
  selector: 'app-aspect-ratio-demo',
  imports: [LkAspectRatio],
  template: `
    <div class="grid gap-6 sm:grid-cols-2">
      <lk-aspect-ratio [ratio]="16 / 9" class="rounded-lg border border-border bg-muted">
        <div class="flex size-full items-center justify-center text-sm text-muted-foreground">
          16 : 9
        </div>
      </lk-aspect-ratio>
      <lk-aspect-ratio [ratio]="1" class="max-w-48 rounded-lg border border-border bg-muted">
        <div class="flex size-full items-center justify-center text-sm text-muted-foreground">
          1 : 1
        </div>
      </lk-aspect-ratio>
    </div>
  `,
})
export class AspectRatioDemoComponent {}
