import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  LkPromptInput,
  LkPromptInputBody,
  LkPromptInputFooter,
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
});
