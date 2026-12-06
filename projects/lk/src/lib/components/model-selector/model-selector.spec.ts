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
  it('opens on trigger click inside a form without submitting, shows groups/items, filters, and selects models', async () => {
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
        <form (submit)="onSubmit($event)">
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
                <lk-model-selector-group heading="OpenAI">
                  <lk-model-selector-item
                    value="gpt-4o"
                    [keywords]="['openai']"
                    (select)="selected.set($event)"
                  >
                    <lk-model-selector-logo provider="openai" />
                    <lk-model-selector-name>GPT-4o</lk-model-selector-name>
                  </lk-model-selector-item>
                </lk-model-selector-group>
              </lk-model-selector-list>
            </lk-model-selector-content>
          </lk-model-selector>
        </form>
      `,
    })
    class Host {
      readonly open = signal(false);
      readonly selected = signal('gemini-2.5-flash');
      formSubmitted = false;

      onSubmit(event: Event): void {
        event.preventDefault();
        this.formSubmitted = true;
      }
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '[data-slot="model-selector-trigger"]',
    ) as HTMLButtonElement;
    expect(trigger.getAttribute('type')).toBe('button');

    trigger.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.formSubmitted).toBe(false);
    expect(fixture.componentInstance.open()).toBe(true);

    const groups = Array.from(
      fixture.nativeElement.querySelectorAll('[data-slot="model-selector-group"]'),
    ) as HTMLElement[];
    expect(groups.length).toBe(2);
    expect(groups[0].classList.contains('hidden')).toBe(false);
    expect(groups[1].classList.contains('hidden')).toBe(false);

    const empty = fixture.nativeElement.querySelector('[data-slot="command-empty"]') as HTMLElement;
    expect(empty.classList.contains('hidden')).toBe(true);

    const searchInput = fixture.nativeElement.querySelector(
      'input[data-slot="command-input"]',
    ) as HTMLInputElement;
    searchInput.value = 'openai';
    searchInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(groups[0].classList.contains('hidden')).toBe(true);
    expect(groups[1].classList.contains('hidden')).toBe(false);
    expect(empty.classList.contains('hidden')).toBe(true);

    searchInput.value = 'nonexistent-model';
    searchInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(groups[0].classList.contains('hidden')).toBe(true);
    expect(groups[1].classList.contains('hidden')).toBe(true);
    expect(empty.classList.contains('hidden')).toBe(false);

    searchInput.value = 'gemini';
    searchInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const item = fixture.nativeElement.querySelector(
      'lk-model-selector-item lk-command-item',
    ) as HTMLElement;
    expect(item).toBeTruthy();
    item.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selected()).toBe('gemini-2.5-pro');
    expect(fixture.componentInstance.open()).toBe(false);
  });
});
