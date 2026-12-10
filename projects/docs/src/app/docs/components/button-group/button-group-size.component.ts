import { Component } from '@angular/core';
import { LucidePlus } from '@lucide/angular';
import { LkButton, LkButtonGroup, LkIcon } from 'lk';

@Component({
  selector: 'app-button-group-size',
  imports: [LkButton, LkButtonGroup, LkIcon],
  template: `
    <div class="flex flex-col items-start gap-8">
      <lk-button-group>
        <button lkButton type="button" variant="outline" size="sm">Small</button>
        <button lkButton type="button" variant="outline" size="sm">Button</button>
        <button lkButton type="button" variant="outline" size="sm">Group</button>
        <button lkButton type="button" variant="outline" size="icon-sm" aria-label="Add">
          <lk-icon [icon]="plusIcon" size="sm" />
        </button>
      </lk-button-group>
      <lk-button-group>
        <button lkButton type="button" variant="outline">Default</button>
        <button lkButton type="button" variant="outline">Button</button>
        <button lkButton type="button" variant="outline">Group</button>
        <button lkButton type="button" variant="outline" size="icon" aria-label="Add">
          <lk-icon [icon]="plusIcon" size="sm" />
        </button>
      </lk-button-group>
      <lk-button-group>
        <button lkButton type="button" variant="outline" size="lg">Large</button>
        <button lkButton type="button" variant="outline" size="lg">Button</button>
        <button lkButton type="button" variant="outline" size="lg">Group</button>
        <button lkButton type="button" variant="outline" size="icon-lg" aria-label="Add">
          <lk-icon [icon]="plusIcon" size="sm" />
        </button>
      </lk-button-group>
    </div>
  `,
})
export class ButtonGroupSizeComponent {
  protected readonly plusIcon = LucidePlus;
}
