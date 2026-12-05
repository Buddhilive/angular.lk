import { Component } from '@angular/core';
import {
  LkButton,
  LkButtonGroup,
  LkKbd,
  LkKbdGroup,
  LkTooltip,
  LkTooltipContent,
  LkTooltipProvider,
  LkTooltipTrigger,
} from 'lk';

@Component({
  selector: 'app-kbd-tooltip',
  imports: [
    LkButton,
    LkButtonGroup,
    LkKbd,
    LkKbdGroup,
    LkTooltipProvider,
    LkTooltip,
    LkTooltipTrigger,
    LkTooltipContent,
  ],
  template: `
    <div class="flex flex-wrap gap-4">
      <lk-tooltip-provider>
        <lk-button-group>
          <lk-tooltip>
            <button lkButton type="button" size="sm" variant="outline" lkTooltipTrigger>
              Save
            </button>
            <lk-tooltip-content>
              Save Changes <kbd lkKbd>S</kbd>
            </lk-tooltip-content>
          </lk-tooltip>
          <lk-tooltip>
            <button lkButton type="button" size="sm" variant="outline" lkTooltipTrigger>
              Print
            </button>
            <lk-tooltip-content>
              Print Document
              <lk-kbd-group>
                <kbd lkKbd>Ctrl</kbd>
                <kbd lkKbd>P</kbd>
              </lk-kbd-group>
            </lk-tooltip-content>
          </lk-tooltip>
        </lk-button-group>
      </lk-tooltip-provider>
    </div>
  `,
})
export class KbdTooltipComponent {}
