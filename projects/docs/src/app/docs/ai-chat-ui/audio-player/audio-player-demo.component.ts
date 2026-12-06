import { Component } from '@angular/core';
import {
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
} from 'lk';

function createToneWavBase64(): string {
  const sampleRate = 8000;
  const numSamples = 6400; // 0.8s
  const bytes = new Uint8Array(44 + numSamples);
  const view = new DataView(bytes.buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) bytes[offset + i] = str.charCodeAt(i);
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples, true);
  writeStr(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples, true);
  for (let i = 0; i < numSamples; i += 1) {
    const env = Math.sin((Math.PI * i) / numSamples);
    bytes[44 + i] = 128 + Math.round(36 * env * Math.sin((2 * Math.PI * 440 * i) / sampleRate));
  }
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

@Component({
  selector: 'app-audio-player-demo',
  imports: [
    LkAudioPlayer,
    LkAudioPlayerElement,
    LkAudioPlayerControlBar,
    LkAudioPlayerPlayButton,
    LkAudioPlayerSeekBackwardButton,
    LkAudioPlayerTimeDisplay,
    LkAudioPlayerTimeRange,
    LkAudioPlayerDurationDisplay,
    LkAudioPlayerSeekForwardButton,
    LkAudioPlayerMuteButton,
    LkAudioPlayerVolumeRange,
  ],
  template: `
    <div class="w-full max-w-xl">
      <lk-audio-player [base64]="audioBase64" mediaType="audio/wav">
        <lk-audio-player-element />
        <lk-audio-player-control-bar>
          <button lkAudioPlayerPlayButton></button>
          <button lkAudioPlayerSeekBackwardButton [seekOffset]="5"></button>
          <lk-audio-player-time-display />
          <lk-audio-player-time-range />
          <lk-audio-player-duration-display />
          <button lkAudioPlayerSeekForwardButton [seekOffset]="5"></button>
          <button lkAudioPlayerMuteButton></button>
          <lk-audio-player-volume-range />
        </lk-audio-player-control-bar>
      </lk-audio-player>
    </div>
  `,
})
export class AudioPlayerDemoComponent {
  readonly audioBase64 = createToneWavBase64();
}
