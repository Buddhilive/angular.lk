import { Component, signal } from '@angular/core';
import { LkField, LkFieldDescription, LkFieldTitle, LkSlider } from 'lk';

@Component({
  selector: 'app-field-slider',
  imports: [LkField, LkFieldDescription, LkFieldTitle, LkSlider],
  template: `
    <div class="w-full max-w-md">
      <lk-field>
        <lk-field-title>Price Range</lk-field-title>
        <p lkFieldDescription>
          Set your budget range ($<span class="font-medium tabular-nums">{{ value()[0] }}</span> -
          <span class="font-medium tabular-nums">{{ value()[1] }}</span>).
        </p>
        <lk-slider
          [(value)]="value"
          [maxValue]="1000"
          [minValue]="0"
          [step]="10"
          class="mt-2 w-full"
          aria-label="Price Range"
        />
      </lk-field>
    </div>
  `,
})
export class FieldSliderComponent {
  readonly value = signal([200, 800]);
}
