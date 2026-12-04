import { Component, signal } from '@angular/core';
import { LkSlider } from 'lk';

@Component({
  selector: 'app-slider-demo',
  imports: [LkSlider],
  template: `
    <div class="grid max-w-md gap-6 rounded-lg border border-border bg-card p-6">
      <div class="space-y-2">
        <div class="flex justify-between text-sm">
          <span>Volume</span>
          <span class="text-muted-foreground">{{ volume()[0] }}%</span>
        </div>
        <lk-slider [(value)]="volume" aria-label="Volume" />
      </div>
      <div class="space-y-2">
        <div class="flex justify-between text-sm">
          <span>Price Range</span>
          <span class="text-muted-foreground">{{ range()[0] }} - {{ range()[1] }}</span>
        </div>
        <lk-slider [(value)]="range" [step]="5" [minStepsBetweenThumbs]="2" aria-label="Price range" />
      </div>
    </div>
  `,
})
export class SliderDemoComponent {
  readonly volume = signal([45]);
  readonly range = signal([25, 75]);
}
