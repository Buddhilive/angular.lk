import { Component } from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupButton,
  LkInputGroupInput,
  LkInputGroupTextarea,
  LkSpinner,
} from 'lk';

@Component({
  selector: 'app-spinner-input-group',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupButton,
    LkInputGroupInput,
    LkInputGroupTextarea,
    LkSpinner,
  ],
  template: `
    <div class="flex w-full max-w-md flex-col gap-4">
      <lk-input-group>
        <input
          lkInputGroupInput
          type="text"
          placeholder="Send a message..."
          aria-label="Send a message"
          disabled
        />
        <lk-input-group-addon align="inline-end">
          <lk-spinner />
        </lk-input-group-addon>
      </lk-input-group>
      <lk-input-group>
        <textarea
          lkInputGroupTextarea
          placeholder="Send a message..."
          aria-label="Send a message"
          disabled
        ></textarea>
        <lk-input-group-addon align="block-end">
          <lk-spinner /> Validating...
          <button
            lkInputGroupButton
            type="button"
            class="ml-auto"
            variant="default"
            aria-label="Send"
          >
            <lk-icon [icon]="arrowUpIcon" size="sm" />
          </button>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class SpinnerInputGroupComponent {
  protected readonly arrowUpIcon = LucideArrowUp;
}
