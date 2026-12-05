import { Component, signal } from '@angular/core';
import {
  LkSelect,
  LkSelectContent,
  LkSelectGroup,
  LkSelectItem,
  LkSelectLabel,
  LkSelectTrigger,
  LkSelectValue,
} from 'lk';

@Component({
  selector: 'app-select-scrollable',
  imports: [
    LkSelect,
    LkSelectContent,
    LkSelectGroup,
    LkSelectItem,
    LkSelectLabel,
    LkSelectTrigger,
    LkSelectValue,
  ],
  template: `
    <lk-select [(value)]="timezone">
      <button lkSelectTrigger class="w-[280px]" aria-label="Select a timezone">
        <lk-select-value placeholder="Select a timezone" />
      </button>
      <lk-select-content>
        <lk-select-group>
          <lk-select-label>North America</lk-select-label>
          <lk-select-item value="est">Eastern Standard Time (EST)</lk-select-item>
          <lk-select-item value="cst">Central Standard Time (CST)</lk-select-item>
          <lk-select-item value="mst">Mountain Standard Time (MST)</lk-select-item>
          <lk-select-item value="pst">Pacific Standard Time (PST)</lk-select-item>
          <lk-select-item value="akst">Alaska Standard Time (AKST)</lk-select-item>
          <lk-select-item value="hst">Hawaii Standard Time (HST)</lk-select-item>
        </lk-select-group>
        <lk-select-group>
          <lk-select-label>Europe &amp; Africa</lk-select-label>
          <lk-select-item value="gmt">Greenwich Mean Time (GMT)</lk-select-item>
          <lk-select-item value="cet">Central European Time (CET)</lk-select-item>
          <lk-select-item value="eet">Eastern European Time (EET)</lk-select-item>
          <lk-select-item value="west">Western European Summer Time (WEST)</lk-select-item>
          <lk-select-item value="cat">Central Africa Time (CAT)</lk-select-item>
          <lk-select-item value="eat">East Africa Time (EAT)</lk-select-item>
        </lk-select-group>
        <lk-select-group>
          <lk-select-label>Asia</lk-select-label>
          <lk-select-item value="msk">Moscow Time (MSK)</lk-select-item>
          <lk-select-item value="ist">India Standard Time (IST)</lk-select-item>
          <lk-select-item value="cst_china">China Standard Time (CST)</lk-select-item>
          <lk-select-item value="jst">Japan Standard Time (JST)</lk-select-item>
          <lk-select-item value="kst">Korea Standard Time (KST)</lk-select-item>
          <lk-select-item value="ist_indonesia">Indonesia Central Standard Time (WITA)</lk-select-item>
        </lk-select-group>
        <lk-select-group>
          <lk-select-label>Australia &amp; Pacific</lk-select-label>
          <lk-select-item value="awst">Australian Western Standard Time (AWST)</lk-select-item>
          <lk-select-item value="acst">Australian Central Standard Time (ACST)</lk-select-item>
          <lk-select-item value="aest">Australian Eastern Standard Time (AEST)</lk-select-item>
          <lk-select-item value="nzst">New Zealand Standard Time (NZST)</lk-select-item>
          <lk-select-item value="fjt">Fiji Time (FJT)</lk-select-item>
        </lk-select-group>
        <lk-select-group>
          <lk-select-label>South America</lk-select-label>
          <lk-select-item value="art">Argentina Time (ART)</lk-select-item>
          <lk-select-item value="bot">Bolivia Time (BOT)</lk-select-item>
          <lk-select-item value="brt">Brasilia Time (BRT)</lk-select-item>
          <lk-select-item value="clt">Chile Standard Time (CLT)</lk-select-item>
        </lk-select-group>
      </lk-select-content>
    </lk-select>
  `,
})
export class SelectScrollableComponent {
  readonly timezone = signal<string | null>(null);
}
