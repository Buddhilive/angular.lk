import { Component } from '@angular/core';
import { LucideMinus, LucidePlus } from '@lucide/angular';
import { LkButton, LkButtonGroup, LkIcon } from 'lk';

@Component({
  selector: 'app-button-group-orientation',
  imports: [LkButton, LkButtonGroup, LkIcon],
  template: `
    <lk-button-group orientation="vertical" aria-label="Media controls" class="h-fit">
      <button lkButton type="button" variant="outline" size="icon" aria-label="Zoom in">
        <lk-icon [icon]="plusIcon" size="sm" />
      </button>
      <button lkButton type="button" variant="outline" size="icon" aria-label="Zoom out">
        <lk-icon [icon]="minusIcon" size="sm" />
      </button>
    </lk-button-group>
  `,
})
export class ButtonGroupOrientationComponent {
  protected readonly plusIcon = LucidePlus;
  protected readonly minusIcon = LucideMinus;
}
