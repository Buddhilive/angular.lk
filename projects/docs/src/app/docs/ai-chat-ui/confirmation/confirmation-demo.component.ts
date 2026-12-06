import { Component, signal } from '@angular/core';
import {
  LkButton,
  LkConfirmation,
  LkConfirmationAccepted,
  LkConfirmationAction,
  LkConfirmationActions,
  LkConfirmationRejected,
  LkConfirmationRequest,
  LkConfirmationTitle,
  type ToolApproval,
  type ToolState,
} from 'lk';

@Component({
  selector: 'app-confirmation-demo',
  imports: [
    LkButton,
    LkConfirmation,
    LkConfirmationTitle,
    LkConfirmationRequest,
    LkConfirmationAccepted,
    LkConfirmationRejected,
    LkConfirmationActions,
    LkConfirmationAction,
  ],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-confirmation [approval]="approval()" [state]="state()">
        <lk-confirmation-title>
          Allow running <code class="font-mono text-xs">npm run registry:build</code>?
        </lk-confirmation-title>
        <lk-confirmation-request>
          <lk-confirmation-actions>
            <button lkConfirmationAction variant="outline" (click)="decide(false)">
              Reject
            </button>
            <button lkConfirmationAction (click)="decide(true)">
              Approve
            </button>
          </lk-confirmation-actions>
        </lk-confirmation-request>
        <lk-confirmation-accepted>Command approved and queued for execution.</lk-confirmation-accepted>
        <lk-confirmation-rejected>Execution declined by user.</lk-confirmation-rejected>
      </lk-confirmation>
      <div>
        <button lkButton size="xs" variant="ghost" (click)="reset()">Reset request</button>
      </div>
    </div>
  `,
})
export class ConfirmationDemoComponent {
  readonly approval = signal<ToolApproval>({ id: 'tool-exec-1' });
  readonly state = signal<ToolState>('approval-requested');

  protected decide(approved: boolean): void {
    this.approval.set({ id: 'tool-exec-1', approved });
    this.state.set(approved ? 'approval-responded' : 'output-denied');
  }

  protected reset(): void {
    this.approval.set({ id: 'tool-exec-1' });
    this.state.set('approval-requested');
  }
}
