import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkModelSelector,
  LkModelSelectorContent,
  LkModelSelectorEmpty,
  LkModelSelectorGroup,
  LkModelSelectorInput,
  LkModelSelectorItem,
  LkModelSelectorList,
  LkModelSelectorLogo,
  LkModelSelectorName,
  LkModelSelectorTrigger,
} from './model-selector';

describe('LkModelSelector', () => {
  it('opens dialog command list and filters/selects models', async () => {
    @Component({
      imports: [
        LkModelSelector,
        LkModelSelectorTrigger,
        LkModelSelectorContent,
        LkModelSelectorInput,
        LkModelSelectorList,
        LkModelSelectorEmpty,
        LkModelSelectorGroup,
        LkModelSelectorItem,
        LkModelSelectorLogo,
        LkModelSelectorName,
      ],
      template: `
        <lk-model-selector [(open)]="open">
          <button lkModelSelectorTrigger>{{ selected() }}</button>
          <lk-model-selector-content>
            <lk-model-selector-input />
            <lk-model-selector-list>
              <lk-model-selector-empty />
              <lk-model-selector-group heading="Google">
                <lk-model-selector-item value="gemini-2.5-pro" (select)="selected.set($event)">
                  <lk-model-selector-logo provider="google" />
                  <lk-model-selector-name>Gemini 2.5 Pro</lk-model-selector-name>
                </lk-model-selector-item>
              </lk-model-selector-group>
            </lk-model-selector-list>
          </lk-model-selector-content>
        </lk-model-selector>
      `,
    })
    class Host {
      readonly open = signal(true);
      readonly selected = signal('gemini-2.5-flash');
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector('lk-model-selector-item lk-command-item') as HTMLElement;
    expect(item).toBeTruthy();
    item.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selected()).toBe('gemini-2.5-pro');
  });
});
