import { Component, signal } from '@angular/core';
import {
  LkVoiceSelector,
  LkVoiceSelectorAttributes,
  LkVoiceSelectorContent,
  LkVoiceSelectorEmpty,
  LkVoiceSelectorGroup,
  LkVoiceSelectorInput,
  LkVoiceSelectorItem,
  LkVoiceSelectorList,
  LkVoiceSelectorName,
  LkVoiceSelectorPreview,
  LkVoiceSelectorTrigger,
  LkVoiceSelectorValue,
} from 'lk';

@Component({
  selector: 'app-voice-selector-demo',
  imports: [
    LkVoiceSelector,
    LkVoiceSelectorTrigger,
    LkVoiceSelectorValue,
    LkVoiceSelectorContent,
    LkVoiceSelectorInput,
    LkVoiceSelectorList,
    LkVoiceSelectorEmpty,
    LkVoiceSelectorGroup,
    LkVoiceSelectorItem,
    LkVoiceSelectorName,
    LkVoiceSelectorAttributes,
    LkVoiceSelectorPreview,
  ],
  template: `
    <div class="flex items-center gap-3">
      <lk-voice-selector [(value)]="voice" [(open)]="open">
        <button lkVoiceSelectorTrigger>
          <lk-voice-selector-value />
        </button>
        <lk-voice-selector-content title="Select Voice Profile">
          <lk-voice-selector-input placeholder="Filter voices..." />
          <lk-voice-selector-list>
            <lk-voice-selector-empty />
            <lk-voice-selector-group heading="Studio Voices">
              @for (v of voices; track v.id) {
                <lk-voice-selector-item [value]="v.id">
                  <lk-voice-selector-name>{{ v.name }}</lk-voice-selector-name>
                  <lk-voice-selector-attributes>{{ v.meta }}</lk-voice-selector-attributes>
                  <button
                    lkVoiceSelectorPreview
                    (previewClick)="previewing.set($event ? v.id : null)"
                  ></button>
                </lk-voice-selector-item>
              }
            </lk-voice-selector-group>
          </lk-voice-selector-list>
        </lk-voice-selector-content>
      </lk-voice-selector>
      <span class="text-xs text-muted-foreground">Active: {{ voice() }}</span>
    </div>
  `,
})
export class VoiceSelectorDemoComponent {
  readonly voice = signal('aria');
  readonly open = signal(false);
  readonly previewing = signal<string | null>(null);

  readonly voices = [
    { id: 'aria', name: 'Aria', meta: 'Warm · Neutral US' },
    { id: 'orion', name: 'Orion', meta: 'Deep · Studio UK' },
    { id: 'lyra', name: 'Lyra', meta: 'Crisp · Conversational' },
  ];
}
