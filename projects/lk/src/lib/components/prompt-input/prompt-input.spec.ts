import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkPromptInput,
  LkPromptInputActionAddAttachments,
  LkPromptInputActionMenu,
  LkPromptInputActionMenuContent,
  LkPromptInputActionMenuTrigger,
  LkPromptInputBody,
  LkPromptInputButton,
  LkPromptInputFooter,
  LkPromptInputSpeechButton,
  LkPromptInputSubmit,
  LkPromptInputTextarea,
  LkPromptInputTools,
  type ChatSubmitStatus,
  type PromptSubmitMessage,
} from './prompt-input';

describe('LkPromptInput', () => {
  it('submits text via Enter or submit button and triggers stop when streaming', async () => {
    @Component({
      imports: [
        LkPromptInput,
        LkPromptInputBody,
        LkPromptInputTextarea,
        LkPromptInputFooter,
        LkPromptInputTools,
        LkPromptInputSubmit,
      ],
      template: `
        <lk-prompt-input
          [status]="status()"
          (promptSubmit)="submitted = $event"
          (promptStop)="stopped = true"
        >
          <lk-prompt-input-body>
            <textarea lkPromptInputTextarea></textarea>
          </lk-prompt-input-body>
          <lk-prompt-input-footer>
            <lk-prompt-input-tools />
            <button lkPromptInputSubmit></button>
          </lk-prompt-input-footer>
        </lk-prompt-input>
      `,
    })
    class Host {
      readonly status = signal<ChatSubmitStatus>('ready');
      submitted: PromptSubmitMessage | null = null;
      stopped = false;
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const textarea = root.querySelector('textarea') as HTMLTextAreaElement;
    textarea.value = 'Build an Angular chart';
    textarea.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const submitBtn = root.querySelector('[data-slot="prompt-input-submit"]') as HTMLButtonElement;
    submitBtn.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.submitted?.text).toBe('Build an Angular chart');
    expect(textarea.value).toBe('');

    fixture.componentInstance.status.set('streaming');
    await fixture.whenStable();
    submitBtn.click();
    expect(fixture.componentInstance.stopped).toBe(true);

    const footer = root.querySelector('[data-slot="prompt-input-footer"]') as HTMLElement;
    expect(footer.getAttribute('data-align')).toBe('block-end');
    expect(footer.className).toContain('order-last');
  });

  it('toggles LkPromptInputButton [pressed] and LkPromptInputSpeechButton cleanly', async () => {
    @Component({
      imports: [
        LkPromptInput,
        LkPromptInputBody,
        LkPromptInputTextarea,
        LkPromptInputFooter,
        LkPromptInputTools,
        LkPromptInputButton,
        LkPromptInputSpeechButton,
      ],
      template: `
        <lk-prompt-input>
          <lk-prompt-input-body>
            <textarea lkPromptInputTextarea></textarea>
          </lk-prompt-input-body>
          <lk-prompt-input-footer>
            <lk-prompt-input-tools>
              <button
                lkPromptInputButton
                [pressed]="searchOn()"
                (click)="searchOn.set(!searchOn())"
              >
                Search
              </button>
              <button lkPromptInputSpeechButton [(listening)]="micOn"></button>
            </lk-prompt-input-tools>
          </lk-prompt-input-footer>
        </lk-prompt-input>
      `,
    })
    class Host {
      readonly searchOn = signal(false);
      readonly micOn = signal(false);
    }

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const searchBtn = root.querySelector('[data-slot="prompt-input-button"]') as HTMLButtonElement;
    const micBtn = root.querySelector('[data-slot="prompt-input-speech-button"]') as HTMLButtonElement;

    expect(searchBtn.getAttribute('aria-pressed')).toBe('false');
    expect(searchBtn.getAttribute('data-state')).toBe('off');
    searchBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.searchOn()).toBe(true);
    expect(searchBtn.getAttribute('aria-pressed')).toBe('true');
    expect(searchBtn.getAttribute('data-state')).toBe('on');
    expect(searchBtn.className).toContain('bg-primary');

    expect(micBtn.getAttribute('aria-pressed')).toBe('false');
    expect(micBtn.getAttribute('data-state')).toBe('off');
    micBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.micOn()).toBe(true);
    expect(micBtn.getAttribute('aria-pressed')).toBe('true');
    expect(micBtn.getAttribute('data-state')).toBe('on');
    micBtn.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.micOn()).toBe(false);
  });

  it('opens action menu popup and triggers file input via Add photos or files', async () => {
    @Component({
      imports: [
        LkPromptInput,
        LkPromptInputBody,
        LkPromptInputTextarea,
        LkPromptInputFooter,
        LkPromptInputTools,
        LkPromptInputActionMenu,
        LkPromptInputActionMenuTrigger,
        LkPromptInputActionMenuContent,
        LkPromptInputActionAddAttachments,
      ],
      template: `
        <lk-prompt-input>
          <lk-prompt-input-body>
            <textarea lkPromptInputTextarea></textarea>
          </lk-prompt-input-body>
          <lk-prompt-input-footer>
            <lk-prompt-input-tools>
              <lk-prompt-input-action-menu>
                <button [lkPromptInputActionMenuTrigger]="plusMenu"></button>
                <ng-template #plusMenu>
                  <lk-prompt-input-action-menu-content>
                    <button lkPromptInputActionAddAttachments></button>
                  </lk-prompt-input-action-menu-content>
                </ng-template>
              </lk-prompt-input-action-menu>
            </lk-prompt-input-tools>
          </lk-prompt-input-footer>
        </lk-prompt-input>
      `,
    })
    class Host {}

    const fixture = TestBed.configureTestingModule({ imports: [Host] }).createComponent(Host);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const fileInput = root.querySelector('input[type="file"]') as HTMLInputElement;
    let filePickerClicks = 0;
    fileInput.click = () => {
      filePickerClicks += 1;
    };

    const trigger = root.querySelector(
      '[data-slot="prompt-input-action-menu-trigger"]',
    ) as HTMLButtonElement;
    trigger.click();
    await fixture.whenStable();

    const menuContent = document.querySelector(
      '[data-slot="prompt-input-action-menu-content"]',
    ) as HTMLElement | null;
    expect(menuContent).toBeTruthy();

    const addItem = document.querySelector(
      '[data-slot="prompt-input-action-add-attachments"]',
    ) as HTMLButtonElement | null;
    expect(addItem).toBeTruthy();
    expect(addItem?.getAttribute('type')).toBe('button');

    addItem?.click();
    await fixture.whenStable();

    expect(filePickerClicks).toBe(1);
    expect(
      document.querySelector('[data-slot="prompt-input-action-menu-content"]'),
    ).toBeNull();
  });
});
