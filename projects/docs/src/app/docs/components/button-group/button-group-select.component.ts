import { Component, signal } from '@angular/core';
import { LucideArrowRight } from '@lucide/angular';
import {
  LkButton,
  LkButtonGroup,
  LkIcon,
  LkInput,
  LkSelect,
  LkSelectContent,
  LkSelectItem,
  LkSelectTrigger,
} from 'lk';

const CURRENCIES = [
  { value: '$', label: 'US Dollar' },
  { value: '€', label: 'Euro' },
  { value: '£', label: 'British Pound' },
];

@Component({
  selector: 'app-button-group-select',
  imports: [
    LkButton,
    LkButtonGroup,
    LkIcon,
    LkInput,
    LkSelect,
    LkSelectContent,
    LkSelectItem,
    LkSelectTrigger,
  ],
  template: `
    <lk-button-group>
      <lk-button-group>
        <lk-select [(value)]="currency">
          <button lkSelectTrigger type="button" class="font-mono" aria-label="Currency">
            {{ currency() }}
          </button>
          <lk-select-content class="min-w-24">
            @for (item of currencies; track item.value) {
              <lk-select-item [value]="item.value">
                {{ item.value }}
                <span class="text-muted-foreground">{{ item.label }}</span>
              </lk-select-item>
            }
          </lk-select-content>
        </lk-select>
        <input lkInput type="text" placeholder="10.00" pattern="[0-9]*" aria-label="Amount" />
      </lk-button-group>
      <lk-button-group>
        <button lkButton type="button" aria-label="Send" size="icon" variant="outline">
          <lk-icon [icon]="arrowRightIcon" size="sm" />
        </button>
      </lk-button-group>
    </lk-button-group>
  `,
})
export class ButtonGroupSelectComponent {
  protected readonly arrowRightIcon = LucideArrowRight;
  protected readonly currencies = CURRENCIES;
  readonly currency = signal('$');
}
