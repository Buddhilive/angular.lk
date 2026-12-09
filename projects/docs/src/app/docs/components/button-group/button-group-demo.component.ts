import { Component } from '@angular/core';
import { LucideChevronDown, LucideCopy, LucideScissors } from '@lucide/angular';
import {
  LkButton,
  LkButtonGroup,
  LkButtonGroupSeparator,
  LkButtonGroupText,
  LkIcon,
} from 'lk';

@Component({
  selector: 'app-button-group-demo',
  imports: [LkButtonGroup, LkButtonGroupText, LkButtonGroupSeparator, LkButton, LkIcon],
  template: `
    <div class="flex flex-wrap items-start gap-6 rounded-lg border border-border bg-card p-6">
      <lk-button-group>
        <button lkButton type="button" variant="outline">
          <lk-icon [icon]="copyIcon" size="sm" />
          Copy
        </button>
        <button lkButton type="button" variant="outline">
          <lk-icon [icon]="scissorsIcon" size="sm" />
          Cut
        </button>
        <lk-button-group-separator />
        <button lkButton type="button" variant="outline" size="icon" aria-label="More options">
          <lk-icon [icon]="chevronDownIcon" size="sm" />
        </button>
      </lk-button-group>

      <lk-button-group>
        <span lkButtonGroupText>https://</span>
        <button lkButton type="button" variant="outline">angular.lk</button>
      </lk-button-group>

      <lk-button-group orientation="vertical">
        <button lkButton type="button" variant="outline" size="sm">Top</button>
        <button lkButton type="button" variant="outline" size="sm">Middle</button>
        <button lkButton type="button" variant="outline" size="sm">Bottom</button>
      </lk-button-group>
    </div>
  `,
})
export class ButtonGroupDemoComponent {
  protected readonly copyIcon = LucideCopy;
  protected readonly scissorsIcon = LucideScissors;
  protected readonly chevronDownIcon = LucideChevronDown;
}
