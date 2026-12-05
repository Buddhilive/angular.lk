import { Component, signal } from '@angular/core';
import { injectDirection, LkButton, LkDirection, type TextDirection } from 'lk';

@Component({
  selector: 'app-direction-reader',
  template: `
    <p class="text-sm text-muted-foreground">
      Active direction: <strong class="text-foreground">{{ dir() }}</strong>
    </p>
  `,
})
export class DirectionReaderComponent {
  readonly dir = injectDirection();
}

@Component({
  selector: 'app-direction-demo',
  imports: [LkDirection, LkButton, DirectionReaderComponent],
  template: `
    <div class="space-y-4 rounded-lg border border-border bg-card p-6">
      <div class="flex items-center gap-2">
        <button lkButton type="button" variant="outline" size="sm" (click)="toggle()">
          Toggle Direction ({{ direction() }})
        </button>
      </div>

      <div
        [lkDirection]="direction()"
        class="rounded-md border border-border bg-background p-4"
      >
        <app-direction-reader />
        <p class="mt-2 text-sm">
          Content inside this container follows the active <code>dir</code> attribute.
        </p>
      </div>
    </div>
  `,
})
export class DirectionDemoComponent {
  readonly direction = signal<TextDirection>('ltr');

  toggle(): void {
    this.direction.update((d) => (d === 'ltr' ? 'rtl' : 'ltr'));
  }
}
