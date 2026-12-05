import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkPopover,
  LkPopoverContent,
  LkPopoverDescription,
  LkPopoverHeader,
  LkPopoverTitle,
  LkPopoverTrigger,
} from 'lk';

@Component({
  selector: 'app-popover-demo',
  imports: [
    LkButton,
    LkPopover,
    LkPopoverTrigger,
    LkPopoverContent,
    LkPopoverHeader,
    LkPopoverTitle,
    LkPopoverDescription,
  ],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-popover [(open)]="open">
        <button lkButton variant="outline" type="button" lkPopoverTrigger>Open popover</button>
        <lk-popover-content>
          <lk-popover-header>
            <lk-popover-title>Dimensions</lk-popover-title>
            <lk-popover-description>Set the dimensions for the layer.</lk-popover-description>
          </lk-popover-header>
        </lk-popover-content>
      </lk-popover>
    </div>
  `,
})
export class PopoverDemoComponent {
  readonly open = signal(false);
}
