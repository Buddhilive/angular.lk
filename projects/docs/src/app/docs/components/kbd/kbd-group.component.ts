import { Component } from '@angular/core';
import { LkKbd, LkKbdGroup } from 'lk';

@Component({
  selector: 'app-kbd-group',
  imports: [LkKbd, LkKbdGroup],
  template: `
    <div class="flex flex-col items-center gap-4">
      <p class="text-sm text-muted-foreground">
        Use
        <lk-kbd-group>
          <kbd lkKbd>Ctrl + B</kbd>
          <kbd lkKbd>Ctrl + K</kbd>
        </lk-kbd-group>
        to open the command palette
      </p>
    </div>
  `,
})
export class KbdGroupComponent {}
