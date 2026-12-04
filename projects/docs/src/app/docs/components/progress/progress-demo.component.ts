import { Component, signal } from '@angular/core';
import { LkButton, LkProgress } from 'lk';

@Component({
  selector: 'app-progress-demo',
  imports: [LkProgress, LkButton],
  template: `
    <div class="space-y-4 rounded-lg border border-border bg-card p-6">
      <lk-progress [value]="value()" class="w-full max-w-md" />
      <div class="flex items-center gap-2">
        <button lkButton type="button" variant="outline" size="sm" (click)="setValue(25)">
          25%
        </button>
        <button lkButton type="button" variant="outline" size="sm" (click)="setValue(66)">
          66%
        </button>
        <button lkButton type="button" variant="outline" size="sm" (click)="setValue(100)">
          100%
        </button>
      </div>
    </div>
  `,
})
export class ProgressDemoComponent {
  readonly value = signal(66);

  setValue(next: number): void {
    this.value.set(next);
  }
}
