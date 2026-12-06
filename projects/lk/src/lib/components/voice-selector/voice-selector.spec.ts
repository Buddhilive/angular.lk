import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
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
} from './voice-selector';

describe('LkVoiceSelector', () => {
  it('renders voice selector dialog, attributes, and selects voice profile', async () => {
    @Component({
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
        <lk-voice-selector [(value)]="voice" [(open)]="open">
          <button lkVoiceSelectorTrigger>
            <lk-voice-selector-value />
          </button>
          <lk-voice-selector-content>
            <lk-voice-selector-input />
            <lk-voice-selector-list>
              <lk-voice-selector-empty />
              <lk-voice-selector-group heading="Natural">
                <lk-voice-selector-item value="aria">
                  <lk-voice-selector-name>Aria</lk-voice-selector-name>
                  <lk-voice-selector-attributes>Warm • US</lk-voice-selector-attributes>
                  <button lkVoiceSelectorPreview></button>
                </lk-voice-selector-item>
              </lk-voice-selector-group>
            </lk-voice-selector-list>
          </lk-voice-selector-content>
        </lk-voice-selector>
      `,
    })
    class Host {
      readonly voice = signal('nova');
      readonly open = signal(true);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('lk-voice-selector-item lk-command-item') as HTMLElement;
    expect(item).toBeTruthy();
    item.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.voice()).toBe('aria');
  });
});
