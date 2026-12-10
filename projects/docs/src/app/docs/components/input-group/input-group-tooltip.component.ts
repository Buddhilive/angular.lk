import { Component } from '@angular/core';
import { LucideCircleQuestionMark, LucideInfo } from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
  LkTooltip,
  LkTooltipContent,
  LkTooltipProvider,
  LkTooltipTrigger,
} from 'lk';

@Component({
  selector: 'app-input-group-tooltip',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
    LkTooltip,
    LkTooltipContent,
    LkTooltipProvider,
    LkTooltipTrigger,
  ],
  template: `
    <lk-tooltip-provider>
      <div class="grid w-full max-w-sm gap-4">
        <lk-input-group>
          <input lkInputGroupInput placeholder="Enter password" type="password" aria-label="Password" />
          <lk-input-group-addon align="inline-end">
            <lk-tooltip>
              <button
                lkInputGroupButton
                type="button"
                variant="ghost"
                aria-label="Info"
                size="icon-xs"
                lkTooltipTrigger
              >
                <lk-icon [icon]="infoIcon" size="sm" />
              </button>
              <lk-tooltip-content>Password must be at least 8 characters</lk-tooltip-content>
            </lk-tooltip>
          </lk-input-group-addon>
        </lk-input-group>

        <lk-input-group>
          <input lkInputGroupInput type="email" placeholder="Your email address" aria-label="Email address" />
          <lk-input-group-addon align="inline-end">
            <lk-tooltip>
              <button
                lkInputGroupButton
                type="button"
                variant="ghost"
                aria-label="Help"
                size="icon-xs"
                lkTooltipTrigger
              >
                <lk-icon [icon]="helpIcon" size="sm" />
              </button>
              <lk-tooltip-content>We'll use this to send you notifications</lk-tooltip-content>
            </lk-tooltip>
          </lk-input-group-addon>
        </lk-input-group>

        <lk-input-group>
          <input lkInputGroupInput type="text" placeholder="Enter API key" aria-label="API key" />
          <lk-input-group-addon>
            <lk-tooltip>
              <button
                lkInputGroupButton
                type="button"
                variant="ghost"
                aria-label="Help"
                size="icon-xs"
                lkTooltipTrigger
              >
                <lk-icon [icon]="helpIcon" size="sm" />
              </button>
              <lk-tooltip-content side="left">Click for help with API keys</lk-tooltip-content>
            </lk-tooltip>
          </lk-input-group-addon>
        </lk-input-group>
      </div>
    </lk-tooltip-provider>
  `,
})
export class InputGroupTooltipComponent {
  protected readonly infoIcon = LucideInfo;
  protected readonly helpIcon = LucideCircleQuestionMark;
}
