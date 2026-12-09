import { Component } from '@angular/core';
import { LucideInfo } from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
  LkLabel,
  LkTooltip,
  LkTooltipContent,
  LkTooltipProvider,
  LkTooltipTrigger,
} from 'lk';

@Component({
  selector: 'app-input-group-label',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
    LkLabel,
    LkTooltip,
    LkTooltipContent,
    LkTooltipProvider,
    LkTooltipTrigger,
  ],
  template: `
    <div class="grid w-full max-w-sm gap-4">
      <lk-input-group>
        <input lkInputGroupInput id="input-group-label-username" type="text" placeholder="shadcn" />
        <lk-input-group-addon>
          <label lkLabel for="input-group-label-username">&#64;</label>
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <input
          lkInputGroupInput
          id="input-group-label-email"
          type="email"
          placeholder="shadcn@vercel.com"
        />
        <lk-input-group-addon align="block-start">
          <label lkLabel for="input-group-label-email" class="text-foreground">Email</label>
          <lk-tooltip-provider>
            <lk-tooltip>
              <button
                lkInputGroupButton
                type="button"
                variant="ghost"
                aria-label="Help"
                class="ml-auto rounded-full"
                size="icon-xs"
                lkTooltipTrigger
              >
                <lk-icon [icon]="infoIcon" size="sm" />
              </button>
              <lk-tooltip-content>We'll use this to send you notifications</lk-tooltip-content>
            </lk-tooltip>
          </lk-tooltip-provider>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupLabelComponent {
  protected readonly infoIcon = LucideInfo;
}
