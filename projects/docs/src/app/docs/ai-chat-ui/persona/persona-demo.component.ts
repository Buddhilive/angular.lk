import { Component, signal } from '@angular/core';
import { LkButton, LkPersona, type PersonaState, type PersonaVariant } from 'lk';

@Component({
  selector: 'app-persona-demo',
  imports: [LkButton, LkPersona],
  template: `
    <div class="flex flex-col items-start gap-4">
      <div class="flex items-center gap-6 rounded-xl border border-border bg-card p-6">
        <lk-persona [state]="state()" [variant]="variant()" size="lg" />
        <div class="space-y-1 text-sm">
          <p class="font-medium capitalize text-foreground">State: {{ state() }}</p>
          <p class="text-xs capitalize text-muted-foreground">Variant: {{ variant() }}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5">
        @for (s of states; track s) {
          <button
            lkButton
            size="xs"
            [variant]="state() === s ? 'default' : 'outline'"
            (click)="state.set(s)"
          >
            {{ s }}
          </button>
        }
      </div>

      <div class="flex flex-wrap gap-1.5">
        @for (v of variants; track v) {
          <button
            lkButton
            size="xs"
            [variant]="variant() === v ? 'secondary' : 'ghost'"
            (click)="variant.set(v)"
          >
            {{ v }}
          </button>
        }
      </div>
    </div>
  `,
})
export class PersonaDemoComponent {
  readonly states: PersonaState[] = ['idle', 'listening', 'thinking', 'speaking', 'asleep'];
  readonly variants: PersonaVariant[] = ['opal', 'halo', 'obsidian'];
  readonly state = signal<PersonaState>('listening');
  readonly variant = signal<PersonaVariant>('opal');
}
