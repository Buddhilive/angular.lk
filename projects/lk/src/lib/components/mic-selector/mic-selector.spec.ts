import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkMicSelector,
  LkMicSelectorContent,
  LkMicSelectorEmpty,
  LkMicSelectorInput,
  LkMicSelectorItem,
  LkMicSelectorLabel,
  LkMicSelectorList,
  LkMicSelectorTrigger,
  LkMicSelectorValue,
  type MicDeviceItem,
} from './mic-selector';

describe('LkMicSelector', () => {
  it('displays custom microphone devices and updates selected value', async () => {
    @Component({
      imports: [
        LkMicSelector,
        LkMicSelectorTrigger,
        LkMicSelectorValue,
        LkMicSelectorContent,
        LkMicSelectorInput,
        LkMicSelectorList,
        LkMicSelectorEmpty,
        LkMicSelectorItem,
        LkMicSelectorLabel,
      ],
      template: `
        <lk-mic-selector [(value)]="micId" [(open)]="open" [devices]="devices">
          <button lkMicSelectorTrigger>
            <lk-mic-selector-value />
          </button>
          <lk-mic-selector-content>
            <lk-mic-selector-input />
            <lk-mic-selector-list>
              <lk-mic-selector-empty />
              @for (d of devices; track d.deviceId) {
                <lk-mic-selector-item [value]="d.deviceId">
                  <lk-mic-selector-label>{{ d.label }}</lk-mic-selector-label>
                </lk-mic-selector-item>
              }
            </lk-mic-selector-list>
          </lk-mic-selector-content>
        </lk-mic-selector>
      `,
    })
    class Host {
      readonly micId = signal('mic-1');
      readonly open = signal(true);
      readonly devices: MicDeviceItem[] = [
        { deviceId: 'mic-1', label: 'Built-in Mic' },
        { deviceId: 'mic-2', label: 'USB Studio Mic' },
      ];
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector('[data-slot="mic-selector-trigger"]') as HTMLElement;
    expect(trigger.textContent).toContain('Built-in Mic');

    const items = document.querySelectorAll('lk-mic-selector-item lk-command-item');
    expect(items).toHaveLength(2);
    (items[1] as HTMLElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.micId()).toBe('mic-2');
  });
});
