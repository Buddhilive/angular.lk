import { Component, signal } from '@angular/core';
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
} from 'lk';

@Component({
  selector: 'app-mic-selector-demo',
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
    <lk-mic-selector [(value)]="selectedMic" [(open)]="open" [devices]="devices">
      <button lkMicSelectorTrigger>
        <lk-mic-selector-value />
      </button>
      <lk-mic-selector-content>
        <lk-mic-selector-input placeholder="Search microphones..." />
        <lk-mic-selector-list>
          <lk-mic-selector-empty />
          @for (device of devices; track device.deviceId) {
            <lk-mic-selector-item [value]="device.deviceId">
              <lk-mic-selector-label>{{ device.label }}</lk-mic-selector-label>
            </lk-mic-selector-item>
          }
        </lk-mic-selector-list>
      </lk-mic-selector-content>
    </lk-mic-selector>
  `,
})
export class MicSelectorDemoComponent {
  readonly selectedMic = signal('default');
  readonly open = signal(false);

  readonly devices: MicDeviceItem[] = [
    { deviceId: 'default', label: 'MacBook Pro Microphone (Default)' },
    { deviceId: 'usb-shure', label: 'Shure MV7 USB Condenser' },
    { deviceId: 'airpods', label: 'AirPods Pro Hands-Free Audio' },
  ];
}
