import { Component, signal } from '@angular/core';
import { LucideAudioLines, LucidePlus } from '@lucide/angular';
import {
  LkButton,
  LkButtonGroup,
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
  selector: 'app-button-group-input-group',
  imports: [
    LkButton,
    LkButtonGroup,
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
    LkTooltipProvider,
    LkTooltip,
    LkTooltipTrigger,
    LkTooltipContent,
  ],
  template: `
    <lk-tooltip-provider>
      <lk-button-group class="[--radius:9999rem]">
        <lk-button-group>
          <button lkButton type="button" variant="outline" size="icon" aria-label="Attach file">
            <lk-icon [icon]="plusIcon" size="sm" />
          </button>
        </lk-button-group>
        <lk-button-group>
          <lk-input-group>
            <input
              lkInputGroupInput
              type="text"
              [placeholder]="voiceEnabled() ? 'Record and send audio...' : 'Send a message...'"
              [disabled]="voiceEnabled()"
              aria-label="Message"
            />
            <lk-input-group-addon align="inline-end">
              <lk-tooltip>
                <button
                  lkInputGroupButton
                  type="button"
                  size="icon-xs"
                  lkTooltipTrigger
                  [attr.data-active]="voiceEnabled()"
                  [attr.aria-pressed]="voiceEnabled()"
                  aria-label="Voice Mode"
                  class="data-[active=true]:bg-orange-100 data-[active=true]:text-orange-700 dark:data-[active=true]:bg-orange-800 dark:data-[active=true]:text-orange-100"
                  (click)="toggleVoice()"
                >
                  <lk-icon [icon]="audioLinesIcon" size="sm" />
                </button>
                <lk-tooltip-content>Voice Mode</lk-tooltip-content>
              </lk-tooltip>
            </lk-input-group-addon>
          </lk-input-group>
        </lk-button-group>
      </lk-button-group>
    </lk-tooltip-provider>
  `,
})
export class ButtonGroupInputGroupComponent {
  protected readonly plusIcon = LucidePlus;
  protected readonly audioLinesIcon = LucideAudioLines;
  readonly voiceEnabled = signal(false);

  toggleVoice(): void {
    this.voiceEnabled.update((v) => !v);
  }
}
