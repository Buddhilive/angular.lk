import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkCheckpoint, LkCheckpointIcon, LkCheckpointTrigger } from './checkpoint';

describe('LkCheckpoint', () => {
  it('renders checkpoint divider and emits restore click event', async () => {
    @Component({
      imports: [LkCheckpoint, LkCheckpointIcon, LkCheckpointTrigger],
      template: `
        <lk-checkpoint [restored]="restored()">
          <lk-checkpoint-icon />
          <button lkCheckpointTrigger (restore)="restored.set(true)">Restore</button>
        </lk-checkpoint>
      `,
    })
    class Host {
      readonly restored = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const host = root.querySelector('[data-slot="checkpoint"]') as HTMLElement;
    const trigger = root.querySelector('[data-slot="checkpoint-trigger"]') as HTMLButtonElement;

    expect(host.getAttribute('data-restored')).toBe('false');
    trigger.click();
    await fixture.whenStable();
    expect(host.getAttribute('data-restored')).toBe('true');
  });
});
