import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LkTranscription, type TranscriptionSegmentData } from './transcription';

describe('LkTranscription', () => {
  it('highlights active time-synced segment and emits seek timestamp on click', async () => {
    @Component({
      imports: [LkTranscription],
      template: `
        <lk-transcription
          [segments]="segments"
          [currentTime]="time()"
          (seek)="seeked = $event"
        />
      `,
    })
    class Host {
      readonly time = signal(2.5);
      seeked = -1;
      readonly segments: TranscriptionSegmentData[] = [
        { text: 'Hello world.', startSecond: 0, endSecond: 2 },
        { text: 'Angular signals rock.', startSecond: 2, endSecond: 5 },
      ];
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const buttons = fixture.nativeElement.querySelectorAll(
      '[data-slot="transcription-segment"] button',
    ) as NodeListOf<HTMLButtonElement>;
    expect(buttons[0].getAttribute('data-active')).toBeNull();
    expect(buttons[1].getAttribute('data-active')).toBe('true');

    buttons[0].click();
    expect(fixture.componentInstance.seeked).toBe(0);
  });
});
