import { Component } from '@angular/core';
import { LkInputGroup, LkInputGroupAddon, LkInputGroupButton, LkTextarea } from 'lk';

@Component({
  selector: 'app-input-group-custom',
  imports: [LkInputGroup, LkInputGroupAddon, LkInputGroupButton, LkTextarea],
  template: `
    <div class="grid w-full max-w-sm gap-6">
      <lk-input-group>
        <textarea
          lkTextarea
          [autoResize]="true"
          data-slot="input-group-control"
          class="flex min-h-16 w-full resize-none rounded-md border-0 bg-transparent px-3 py-2.5 text-base shadow-none outline-none focus-visible:ring-0 md:text-sm dark:bg-transparent"
          placeholder="Autoresize textarea..."
          aria-label="Autoresize textarea"
        ></textarea>
        <lk-input-group-addon align="block-end">
          <button lkInputGroupButton type="button" class="ml-auto" size="sm" variant="default">
            Submit
          </button>
        </lk-input-group-addon>
      </lk-input-group>
    </div>
  `,
})
export class InputGroupCustomComponent {}
