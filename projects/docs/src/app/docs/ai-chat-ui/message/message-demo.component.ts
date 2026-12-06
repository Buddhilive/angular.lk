import { Component, signal } from '@angular/core';
import { CopyIcon, CheckIcon, LucideAngularModule, RefreshCwIcon } from 'lucide-angular';
import {
  LkBubble,
  LkBubbleContent,
  LkMessage,
  LkMessageAction,
  LkMessageActions,
  LkMessageAvatar,
  LkMessageBranch,
  LkMessageBranchContent,
  LkMessageBranchItem,
  LkMessageBranchNext,
  LkMessageBranchPage,
  LkMessageBranchPrevious,
  LkMessageBranchSelector,
  LkMessageContent,
  LkMessageFooter,
  LkMessageGroup,
  LkMessageHeader,
  LkMessageResponse,
  LkMessageToolbar,
} from 'lk';

@Component({
  selector: 'app-message-demo',
  imports: [
    LucideAngularModule,
    LkMessageGroup,
    LkMessage,
    LkMessageAvatar,
    LkMessageContent,
    LkMessageHeader,
    LkMessageFooter,
    LkMessageResponse,
    LkMessageToolbar,
    LkMessageActions,
    LkMessageAction,
    LkMessageBranch,
    LkMessageBranchContent,
    LkMessageBranchItem,
    LkMessageBranchSelector,
    LkMessageBranchPrevious,
    LkMessageBranchNext,
    LkMessageBranchPage,
    LkBubble,
    LkBubbleContent,
  ],
  template: `
    <lk-message-group class="w-full max-w-xl gap-5">
      <lk-message align="end">
        <lk-message-avatar class="size-8 text-xs font-medium">U</lk-message-avatar>
        <lk-message-content>
          <lk-bubble variant="default">
            <lk-bubble-content>
              Show me how to derive computed state with Angular 22 signals.
            </lk-bubble-content>
          </lk-bubble>
          <lk-message-footer>09:12 AM</lk-message-footer>
        </lk-message-content>
      </lk-message>

      <lk-message align="start">
        <lk-message-avatar class="size-8 text-xs font-medium">AI</lk-message-avatar>
        <lk-message-content>
          <lk-message-header>Assistant</lk-message-header>
          <lk-bubble variant="secondary">
            <lk-bubble-content>
              <lk-message-branch [(branch)]="branch">
                <lk-message-branch-content>
                  <lk-message-branch-item [index]="0">
                    <lk-message-response [content]="responses[0]" />
                  </lk-message-branch-item>
                  <lk-message-branch-item [index]="1">
                    <lk-message-response [content]="responses[1]" />
                  </lk-message-branch-item>
                </lk-message-branch-content>
                <lk-message-toolbar>
                  <lk-message-branch-selector>
                    <button lkMessageBranchPrevious></button>
                    <lk-message-branch-page />
                    <button lkMessageBranchNext></button>
                  </lk-message-branch-selector>
                  <lk-message-actions>
                    <button lkMessageAction tooltip="Copy response" (click)="copyActive()">
                      <lucide-icon [img]="copied() ? CheckIcon : CopyIcon" class="size-3.5" aria-hidden="true" />
                    </button>
                    <button lkMessageAction tooltip="Switch alternative" (click)="cycleBranch()">
                      <lucide-icon [img]="RefreshCwIcon" class="size-3.5" aria-hidden="true" />
                    </button>
                  </lk-message-actions>
                </lk-message-toolbar>
              </lk-message-branch>
            </lk-bubble-content>
          </lk-bubble>
          <lk-message-footer>09:13 AM</lk-message-footer>
        </lk-message-content>
      </lk-message>
    </lk-message-group>
  `,
})
export class MessageDemoComponent {
  protected readonly CopyIcon = CopyIcon;
  protected readonly CheckIcon = CheckIcon;
  protected readonly RefreshCwIcon = RefreshCwIcon;
  readonly branch = signal(0);
  readonly copied = signal(false);

  readonly responses = [
    'Use `computed()` to derive memoized values lazily:\n\n```ts\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\n```',
    'Prefer `linkedSignal()` when derived state also needs local overrides while staying reactive to upstream changes.',
  ];

  protected copyActive(): void {
    const text = this.responses[this.branch()] ?? '';
    void navigator.clipboard?.writeText(text);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  protected cycleBranch(): void {
    this.branch.update((i) => (i + 1) % this.responses.length);
  }
}

