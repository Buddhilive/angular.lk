import { Component } from '@angular/core';
import { LucideLoader } from '@lucide/angular';
import {
  LkIcon,
  LkInputGroup,
  LkInputGroupAddon,
  LkInputGroupInput,
  LkInputGroupText,
  LkSpinner,
} from 'lk';

@Component({
  selector: 'app-input-group-spinner',
  imports: [
    LkIcon,
    LkInputGroup,
    LkInputGroupAddon,
    LkInputGroupInput,
    LkInputGroupText,
    LkSpinner,
  ],
  template: `
    <div class="grid w-full max-w-sm gap-4">
      <lk-input-group [disabled]="true">
        <input lkInputGroupInput placeholder="Searching..." disabled aria-label="Searching" />
        <lk-input-group-addon align="inline-end">
          <lk-spinner />
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group [disabled]="true">
        <input lkInputGroupInput placeholder="Processing..." disabled aria-label="Processing" />
        <lk-input-group-addon>
          <lk-spinner />
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group [disabled]="true">
        <input lkInputGroupInput placeholder="Saving changes..." disabled aria-label="Saving changes" />
        <lk-input-group-addon align="inline-end">
          <span lkInputGroupText>Saving...</span>
          <lk-spinner />
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group [disabled]="true">
        <input lkInputGroupInput placeholder="Refreshing data..." disabled aria-label="Refreshing data" />
        <lk-input-group-addon>
          <lk-icon [icon]="loaderIcon" size="sm" class="animate-spin" />
        </lk-input-group-addon>
        <lk-input-group-addon align="inline-end">
          <span lkInputGroupText class="text-muted-foreground">Please wait...</span>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupSpinnerComponent {
  protected readonly loaderIcon = LucideLoader;
}
