import { Component } from '@angular/core';
import {
  LkButton,
  LkTooltip,
  LkTooltipContent,
  LkTooltipProvider,
  LkTooltipTrigger,
} from 'lk';

@Component({
  selector: 'app-tooltip-demo',
  imports: [LkButton, LkTooltipProvider, LkTooltip, LkTooltipTrigger, LkTooltipContent],
  template: `
    <div class="rounded-lg border border-border bg-card p-6">
      <lk-tooltip-provider [delayDuration]="150">
        <lk-tooltip>
          <button lkButton variant="outline" type="button" lkTooltipTrigger>Hover</button>
          <lk-tooltip-content>Add to library</lk-tooltip-content>
        </lk-tooltip>
      </lk-tooltip-provider>
    </div>
  `,
})
export class TooltipDemoComponent {}
