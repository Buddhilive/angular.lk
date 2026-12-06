import { Component, signal } from '@angular/core';
import { LkButton, LkCheckpoint, LkCheckpointIcon, LkCheckpointTrigger } from 'lk';

@Component({
  selector: 'app-checkpoint-demo',
  imports: [LkCheckpoint, LkCheckpointIcon, LkCheckpointTrigger, LkButton],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-checkpoint [restored]="restored()">
        <lk-checkpoint-icon />
        <button
          lkCheckpointTrigger
          tooltip="Revert conversation to this turn"
          (restore)="restored.set(true)"
        >
          {{ restored() ? 'Restored' : 'Restore checkpoint' }}
        </button>
      </lk-checkpoint>
      @if (restored()) {
        <div class="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
          <span>Workspace reverted to snapshot before edit #4.</span>
          <button lkButton size="xs" variant="ghost" (click)="restored.set(false)">Reset</button>
        </div>
      }
    </div>
  `,
})
export class CheckpointDemoComponent {
  readonly restored = signal(false);
}
