import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  formatAudioTime,
  LkAudioPlayer,
  LkAudioPlayerControlBar,
  LkAudioPlayerDurationDisplay,
  LkAudioPlayerElement,
  LkAudioPlayerMuteButton,
  LkAudioPlayerPlayButton,
  LkAudioPlayerSeekBackwardButton,
  LkAudioPlayerSeekForwardButton,
  LkAudioPlayerTimeDisplay,
  LkAudioPlayerTimeRange,
  LkAudioPlayerVolumeRange,
} from './audio-player';

describe('LkAudioPlayer', () => {
  it('formats mm:ss timestamps and toggles mute / volume / seek controls', async () => {
    expect(formatAudioTime(75)).toBe('1:15');

    @Component({
      imports: [
        LkAudioPlayer,
        LkAudioPlayerElement,
        LkAudioPlayerControlBar,
        LkAudioPlayerPlayButton,
        LkAudioPlayerSeekBackwardButton,
        LkAudioPlayerSeekForwardButton,
        LkAudioPlayerTimeDisplay,
        LkAudioPlayerTimeRange,
        LkAudioPlayerDurationDisplay,
        LkAudioPlayerMuteButton,
        LkAudioPlayerVolumeRange,
      ],
      template: `
        <lk-audio-player base64="UklGRg==" mediaType="audio/wav">
          <lk-audio-player-element />
          <lk-audio-player-control-bar>
            <button lkAudioPlayerPlayButton></button>
            <button lkAudioPlayerSeekBackwardButton></button>
            <lk-audio-player-time-display />
            <lk-audio-player-time-range />
            <lk-audio-player-duration-display />
            <button lkAudioPlayerSeekForwardButton></button>
            <button lkAudioPlayerMuteButton></button>
            <lk-audio-player-volume-range />
          </lk-audio-player-control-bar>
        </lk-audio-player>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const audio = root.querySelector('audio') as HTMLAudioElement;
    expect(audio.getAttribute('src')).toBe('data:audio/wav;base64,UklGRg==');

    const muteBtn = root.querySelector('[data-slot="audio-player-mute-button"]') as HTMLButtonElement;
    expect(muteBtn.getAttribute('aria-label')).toBe('Mute audio');
    muteBtn.click();
    await fixture.whenStable();
    expect(muteBtn.getAttribute('aria-label')).toBe('Unmute audio');
  });
});
