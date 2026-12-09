import { Component } from '@angular/core';
import {
  LucideCheck,
  LucideCreditCard,
  LucideInfo,
  LucideMail,
  LucideSearch,
  LucideStar,
} from '@lucide/angular';
import { LkIcon, LkInputGroup, LkInputGroupAddon, LkInputGroupInput } from 'lk';

@Component({
  selector: 'app-input-group-icon',
  imports: [LkIcon, LkInputGroup, LkInputGroupAddon, LkInputGroupInput],
  template: `
    <div class="grid w-full max-w-sm gap-6">
      <lk-input-group>
        <input lkInputGroupInput type="search" placeholder="Search..." aria-label="Search" />
        <lk-input-group-addon>
          <lk-icon [icon]="searchIcon" size="sm" />
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <input lkInputGroupInput type="email" placeholder="Enter your email" aria-label="Email" />
        <lk-input-group-addon>
          <lk-icon [icon]="mailIcon" size="sm" />
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <input lkInputGroupInput type="text" placeholder="Card number" aria-label="Card number" />
        <lk-input-group-addon>
          <lk-icon [icon]="creditCardIcon" size="sm" />
        </lk-input-group-addon>
        <lk-input-group-addon align="inline-end">
          <lk-icon [icon]="checkIcon" size="sm" />
        </lk-input-group-addon>
      </lk-input-group>

      <lk-input-group>
        <input lkInputGroupInput type="text" placeholder="Card number" aria-label="Card number with icons" />
        <lk-input-group-addon align="inline-end">
          <lk-icon [icon]="starIcon" size="sm" />
          <lk-icon [icon]="infoIcon" size="sm" />
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupIconComponent {
  protected readonly searchIcon = LucideSearch;
  protected readonly mailIcon = LucideMail;
  protected readonly creditCardIcon = LucideCreditCard;
  protected readonly checkIcon = LucideCheck;
  protected readonly starIcon = LucideStar;
  protected readonly infoIcon = LucideInfo;
}
