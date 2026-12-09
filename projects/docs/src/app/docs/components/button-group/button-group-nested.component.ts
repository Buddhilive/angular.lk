import { Component } from '@angular/core';
import { LucideArrowLeft, LucideArrowRight } from '@lucide/angular';
import { LkButton, LkButtonGroup, LkIcon } from 'lk';

@Component({
  selector: 'app-button-group-nested',
  imports: [LkButton, LkButtonGroup, LkIcon],
  template: `
    <lk-button-group>
      <lk-button-group>
        <button lkButton type="button" variant="outline" size="sm">1</button>
        <button lkButton type="button" variant="outline" size="sm">2</button>
        <button lkButton type="button" variant="outline" size="sm">3</button>
        <button lkButton type="button" variant="outline" size="sm">4</button>
        <button lkButton type="button" variant="outline" size="sm">5</button>
      </lk-button-group>
      <lk-button-group>
        <button lkButton type="button" variant="outline" size="icon-sm" aria-label="Previous">
          <lk-icon [icon]="arrowLeftIcon" size="sm" />
        </button>
        <button lkButton type="button" variant="outline" size="icon-sm" aria-label="Next">
          <lk-icon [icon]="arrowRightIcon" size="sm" />
        </button>
      </lk-button-group>
    </lk-button-group>
  `,
})
export class ButtonGroupNestedComponent {
  protected readonly arrowLeftIcon = LucideArrowLeft;
  protected readonly arrowRightIcon = LucideArrowRight;
}
