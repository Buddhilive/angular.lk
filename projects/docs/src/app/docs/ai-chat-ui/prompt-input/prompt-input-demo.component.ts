import { Component, signal } from '@angular/core';
import { GlobeIcon, LucideAngularModule } from 'lucide-angular';
import {
  LkPromptInput,
  LkPromptInputActionAddAttachments,
  LkPromptInputActionMenu,
  LkPromptInputActionMenuContent,
  LkPromptInputActionMenuTrigger,
  LkPromptInputAttachments,
  LkPromptInputBody,
  LkPromptInputButton,
  LkPromptInputFooter,
  LkPromptInputHeader,
  LkPromptInputSpeechButton,
  LkPromptInputSubmit,
  LkPromptInputTextarea,
  LkPromptInputTools,
  type ChatSubmitStatus,
  type PromptSubmitMessage,
} from 'lk';

@Component({
  selector: 'app-prompt-input-demo',
  imports: [
    LucideAngularModule,
    LkPromptInput,
    LkPromptInputHeader,
    LkPromptInputAttachments,
    LkPromptInputBody,
    LkPromptInputTextarea,
    LkPromptInputFooter,
    LkPromptInputTools,
    LkPromptInputButton,
    LkPromptInputActionMenu,
    LkPromptInputActionMenuTrigger,
    LkPromptInputActionMenuContent,
    LkPromptInputActionAddAttachments,
    LkPromptInputSpeechButton,
    LkPromptInputSubmit,
  ],
  template: `
    <div class="flex w-full max-w-xl flex-col gap-3">
      <lk-prompt-input
        [status]="status()"
        (promptSubmit)="handleSubmit($event)"
        (promptStop)="status.set('ready')"
      >
        <lk-prompt-input-header>
          <lk-prompt-input-attachments />
        </lk-prompt-input-header>
        <lk-prompt-input-body>
          <textarea
            lkPromptInputTextarea
            placeholder="Ask anything or drag files here..."
          ></textarea>
        </lk-prompt-input-body>
        <lk-prompt-input-footer>
          <lk-prompt-input-tools>
            <lk-prompt-input-action-menu>
              <button [lkPromptInputActionMenuTrigger]="menuTpl"></button>
              <ng-template #menuTpl>
                <lk-prompt-input-action-menu-content>
                  <button lkPromptInputActionAddAttachments></button>
                </lk-prompt-input-action-menu-content>
              </ng-template>
            </lk-prompt-input-action-menu>
            <button
              lkPromptInputButton
              [class]="webSearch() ? 'bg-accent text-accent-foreground' : ''"
              (click)="webSearch.set(!webSearch())"
            >
              <lucide-icon [img]="GlobeIcon" class="size-3.5" aria-hidden="true" />
              <span>Search</span>
            </button>
            <button lkPromptInputSpeechButton></button>
          </lk-prompt-input-tools>
          <button lkPromptInputSubmit></button>
        </lk-prompt-input-footer>
      </lk-prompt-input>

      @if (lastMessage()) {
        <p class="text-xs text-muted-foreground">
          Submitted: "{{ lastMessage()!.text }}" ({{ lastMessage()!.files.length }} files)
        </p>
      }
    </div>
  `,
})
export class PromptInputDemoComponent {
  protected readonly GlobeIcon = GlobeIcon;
  readonly status = signal<ChatSubmitStatus>('ready');
  readonly webSearch = signal(false);
  readonly lastMessage = signal<PromptSubmitMessage | null>(null);

  protected handleSubmit(msg: PromptSubmitMessage): void {
    this.lastMessage.set(msg);
    this.status.set('streaming');
    setTimeout(() => {
      if (this.status() === 'streaming') {
        this.status.set('ready');
      }
    }, 1400);
  }
}
