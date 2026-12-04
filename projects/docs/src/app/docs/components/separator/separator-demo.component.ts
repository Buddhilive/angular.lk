import { Component } from '@angular/core';
import { LkSeparator } from 'lk';

@Component({
  selector: 'app-separator-demo',
  imports: [LkSeparator],
  template: `
    <div class="max-w-md rounded-lg border border-border bg-card p-6">
      <div class="space-y-1">
        <h3 class="text-sm leading-none font-medium">Angular Layout Kit</h3>
        <p class="text-sm text-muted-foreground">An accessible Angular 22 component library.</p>
      </div>
      <lk-separator class="my-4" />
      <div class="flex h-5 items-center space-x-4 text-sm">
        <span>Docs</span>
        <lk-separator orientation="vertical" />
        <span>Components</span>
        <lk-separator orientation="vertical" />
        <span>Themes</span>
      </div>
    </div>
  `,
})
export class SeparatorDemoComponent {}
