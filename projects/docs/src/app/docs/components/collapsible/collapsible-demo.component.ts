import { Component, signal } from '@angular/core';
import { ChevronsUpDown, LucideAngularModule } from 'lucide-angular';
import {
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
} from 'lk';

@Component({
  selector: 'app-collapsible-demo',
  imports: [
    LkCollapsible,
    LkCollapsibleTrigger,
    LkCollapsibleContent,
    LucideAngularModule,
  ],
  template: `
    <lk-collapsible [(open)]="isOpen" class="w-full max-w-sm space-y-2">
      <div lkCollapsibleTrigger class="flex items-center justify-between gap-4 px-2 py-1">
        <h4 class="text-sm font-semibold">&#64;angular/cdk repositories</h4>
        <button
          type="button"
          class="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent"
        >
          <lucide-icon [img]="ChevronsUpDown" class="size-4" />
          <span class="sr-only">Toggle</span>
        </button>
      </div>
      <div class="rounded-md border px-4 py-2 font-mono text-sm">&#64;angular/cdk/menu</div>
      <lk-collapsible-content class="space-y-2">
        <div class="rounded-md border px-4 py-2 font-mono text-sm">&#64;angular/cdk/overlay</div>
        <div class="rounded-md border px-4 py-2 font-mono text-sm">&#64;angular/cdk/a11y</div>
      </lk-collapsible-content>
    </lk-collapsible>
  `,
})
export class CollapsibleDemoComponent {
  protected readonly ChevronsUpDown = ChevronsUpDown;
  readonly isOpen = signal(false);
}
