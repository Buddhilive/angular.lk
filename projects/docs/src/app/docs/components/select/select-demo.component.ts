import { Component, signal } from '@angular/core';
import {
  LkSelect,
  LkSelectContent,
  LkSelectGroup,
  LkSelectItem,
  LkSelectLabel,
  LkSelectSeparator,
  LkSelectTrigger,
  LkSelectValue,
} from 'lk';

@Component({
  selector: 'app-select-demo',
  imports: [
    LkSelect,
    LkSelectContent,
    LkSelectGroup,
    LkSelectItem,
    LkSelectLabel,
    LkSelectSeparator,
    LkSelectTrigger,
    LkSelectValue,
  ],
  template: `
    <div class="space-y-3 rounded-lg border border-border bg-card p-6">
      <lk-select [(value)]="fruit">
        <button lkSelectTrigger class="w-[200px]" aria-label="Favorite fruit">
          <lk-select-value placeholder="Select a fruit" />
        </button>
        <lk-select-content>
          <lk-select-group>
            <lk-select-label>Fruits</lk-select-label>
            <lk-select-item value="apple">Apple</lk-select-item>
            <lk-select-item value="banana">Banana</lk-select-item>
            <lk-select-separator />
            <lk-select-item value="mango">Mango</lk-select-item>
          </lk-select-group>
        </lk-select-content>
      </lk-select>
      <p class="text-xs text-muted-foreground">Selected: {{ fruit() || '(none)' }}</p>
    </div>
  `,
})
export class SelectDemoComponent {
  readonly fruit = signal<string | null>(null);
}
