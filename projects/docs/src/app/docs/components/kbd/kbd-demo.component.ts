import { Component } from '@angular/core';
import { LkKbd, LkKbdGroup } from 'lk';

@Component({
  selector: 'app-kbd-demo',
  imports: [LkKbd, LkKbdGroup],
  template: `
    <div class="flex flex-wrap items-center gap-6 rounded-lg border border-border bg-card p-6">
      <lk-kbd-group>
        <kbd lkKbd>⌘</kbd>
        <kbd lkKbd>⇧</kbd>
        <kbd lkKbd>⌥</kbd>
        <kbd lkKbd>⌃</kbd>
      </lk-kbd-group>

      <lk-kbd-group>
        <kbd lkKbd>Ctrl</kbd>
        <span class="text-xs text-muted-foreground">+</span>
        <kbd lkKbd>K</kbd>
      </lk-kbd-group>
    </div>
  `,
})
export class KbdDemoComponent {}
