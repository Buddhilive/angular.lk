import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ToolState } from '../tool';
import {
  LkConfirmation,
  LkConfirmationAccepted,
  LkConfirmationAction,
  LkConfirmationActions,
  LkConfirmationRejected,
  LkConfirmationRequest,
  LkConfirmationTitle,
  type ToolApproval,
} from './confirmation';

describe('LkConfirmation', () => {
  it('switches between approval request, accepted, and rejected slots', async () => {
    @Component({
      imports: [
        LkConfirmation,
        LkConfirmationTitle,
        LkConfirmationRequest,
        LkConfirmationAccepted,
        LkConfirmationRejected,
        LkConfirmationActions,
        LkConfirmationAction,
      ],
      template: `
        <lk-confirmation [approval]="approval()" [state]="state()">
          <lk-confirmation-title>Allow shell command?</lk-confirmation-title>
          <lk-confirmation-request>
            <lk-confirmation-actions>
              <button lkConfirmationAction variant="outline">Reject</button>
              <button lkConfirmationAction>Approve</button>
            </lk-confirmation-actions>
          </lk-confirmation-request>
          <lk-confirmation-accepted>Approved</lk-confirmation-accepted>
          <lk-confirmation-rejected>Rejected</lk-confirmation-rejected>
        </lk-confirmation>
      `,
    })
    class Host {
      readonly approval = signal<ToolApproval>({ id: 'call-1' });
      readonly state = signal<ToolState>('approval-requested');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Approve');

    fixture.componentInstance.approval.set({ id: 'call-1', approved: true });
    fixture.componentInstance.state.set('approval-responded');
    await fixture.whenStable();
    expect(root.textContent).toContain('Approved');

    fixture.componentInstance.approval.set({ id: 'call-1', approved: false });
    fixture.componentInstance.state.set('output-denied');
    await fixture.whenStable();
    expect(root.textContent).toContain('Rejected');
  });
});
