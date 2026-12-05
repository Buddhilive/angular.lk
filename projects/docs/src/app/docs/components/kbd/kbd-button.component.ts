import { Component } from '@angular/core';
import { LkButton, LkKbd } from 'lk';

@Component({
  selector: 'app-kbd-button',
  imports: [LkButton, LkKbd],
  template: `
    <div class="flex flex-wrap items-center gap-4">
      <button lkButton type="button" variant="outline" size="sm" class="pr-2">
        Accept <kbd lkKbd>⏎</kbd>
      </button>
      <button lkButton type="button" variant="outline" size="sm" class="pr-2">
        Cancel <kbd lkKbd>Esc</kbd>
      </button>
    </div>
  `,
})
export class KbdButtonComponent {}
