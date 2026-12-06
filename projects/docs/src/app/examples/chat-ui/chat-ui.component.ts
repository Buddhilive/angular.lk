import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  GlobeIcon,
  LucideAngularModule,
  MessageSquarePlusIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from 'lucide-angular';
import {
  LkAttachment,
  LkAttachmentContent,
  LkAttachmentDescription,
  LkAttachmentGroup,
  LkAttachmentMedia,
  LkAttachmentTitle,
  LkBreadcrumb,
  LkBreadcrumbItem,
  LkBreadcrumbLink,
  LkBreadcrumbList,
  LkBreadcrumbPage,
  LkBreadcrumbSeparator,
  LkBubble,
  LkBubbleContent,
  LkButton,
  LkConversation,
  LkConversationContent,
  LkConversationEmptyState,
  LkConversationScrollButton,
  LkIcon,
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
  LkModelSelector,
  LkModelSelectorContent,
  LkModelSelectorEmpty,
  LkModelSelectorGroup,
  LkModelSelectorInput,
  LkModelSelectorItem,
  LkModelSelectorList,
  LkModelSelectorLogo,
  LkModelSelectorName,
  LkModelSelectorShortcut,
  LkModelSelectorTrigger,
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
  LkReasoning,
  LkReasoningContent,
  LkReasoningTrigger,
  LkSeparator,
  LkSidebarTrigger,
  LkSource,
  LkSources,
  LkSourcesContent,
  LkSourcesTrigger,
  LkSuggestion,
  LkSuggestions,
  messagesToMarkdown,
  type PromptInputError,
  type PromptSubmitMessage,
} from 'lk';
import type { ChatMessage, ChatModelOption } from './chat-ui.models';
import { ExamplesChatStore } from './chat-ui.store';

@Component({
  selector: 'app-chat-ui',
  imports: [
    RouterLink,
    LucideAngularModule,
    LkAttachment,
    LkAttachmentContent,
    LkAttachmentDescription,
    LkAttachmentGroup,
    LkAttachmentMedia,
    LkAttachmentTitle,
    LkBreadcrumb,
    LkBreadcrumbItem,
    LkBreadcrumbLink,
    LkBreadcrumbList,
    LkBreadcrumbPage,
    LkBreadcrumbSeparator,
    LkBubble,
    LkBubbleContent,
    LkButton,
    LkConversation,
    LkConversationContent,
    LkConversationEmptyState,
    LkConversationScrollButton,
    LkIcon,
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
    LkModelSelector,
    LkModelSelectorContent,
    LkModelSelectorEmpty,
    LkModelSelectorGroup,
    LkModelSelectorInput,
    LkModelSelectorItem,
    LkModelSelectorList,
    LkModelSelectorLogo,
    LkModelSelectorName,
    LkModelSelectorShortcut,
    LkModelSelectorTrigger,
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
    LkReasoning,
    LkReasoningContent,
    LkReasoningTrigger,
    LkSeparator,
    LkSidebarTrigger,
    LkSource,
    LkSources,
    LkSourcesContent,
    LkSourcesTrigger,
    LkSuggestion,
    LkSuggestions,
  ],
  host: {
    class: 'flex h-full min-h-0 flex-1 flex-col bg-background text-foreground',
  },
  template: `
    <!-- Sidebar 07 Inset Top Header -->
    <header
      class="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
    >
      <div class="flex min-w-0 flex-1 items-center gap-2">
        <lk-sidebar-trigger class="-ml-1" />
        <lk-separator orientation="vertical" class="mr-2 h-4" />
        <lk-breadcrumb class="min-w-0">
          <ol lkBreadcrumbList class="flex-nowrap">
            <li lkBreadcrumbItem class="hidden md:inline-flex">
              <a lkBreadcrumbLink routerLink="/examples/chat-ui">Examples</a>
            </li>
            <li lkBreadcrumbSeparator class="hidden md:inline-flex"></li>
            <li lkBreadcrumbItem class="hidden sm:inline-flex">
              <a lkBreadcrumbLink routerLink="/examples/chat-ui">Chat UI</a>
            </li>
            <li lkBreadcrumbSeparator class="hidden sm:inline-flex"></li>
            <li lkBreadcrumbItem class="min-w-0">
              <span lkBreadcrumbPage class="block max-w-44 truncate font-medium sm:max-w-xs">
                {{ store.activeThread().title }}
              </span>
            </li>
          </ol>
        </lk-breadcrumb>
      </div>
      <div class="ml-auto flex shrink-0 items-center gap-1.5">
        <button
          lkButton
          variant="ghost"
          size="sm"
          type="button"
          class="gap-1.5 whitespace-nowrap"
          (click)="store.createNewChat()"
        >
          <lucide-icon [img]="MessageSquarePlusIcon" class="size-3.5" aria-hidden="true" />
          <span class="hidden sm:inline">New chat</span>
        </button>
        <button
          lkButton
          variant="ghost"
          size="sm"
          type="button"
          class="gap-1.5 whitespace-nowrap"
          [disabled]="store.activeThread().messages.length === 0"
          (click)="downloadTranscript()"
        >
          <lucide-icon [img]="DownloadIcon" class="size-3.5" aria-hidden="true" />
          <span class="hidden md:inline">Export</span>
        </button>
        <button
          lkButton
          variant="ghost"
          size="sm"
          type="button"
          class="gap-1.5 whitespace-nowrap text-muted-foreground hover:text-foreground"
          [disabled]="store.activeThread().messages.length === 0"
          (click)="store.clearActiveThread()"
        >
          <lucide-icon [img]="RotateCcwIcon" class="size-3.5" aria-hidden="true" />
          <span class="hidden md:inline">Clear</span>
        </button>
      </div>
    </header>

    <!-- Scrollable Conversation Viewport -->
    <div class="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <lk-conversation class="flex-1">
        <lk-conversation-content class="mx-auto w-full max-w-3xl gap-6 px-2 py-6 sm:px-4">
          @if (store.activeThread().messages.length === 0) {
            <lk-conversation-empty-state
              class="min-h-72"
              title="Start a conversation"
              description="Ask about Angular 22 signals, Tailwind v4 tokens, or attach files—or choose a prompt below."
            />
          } @else {
            <lk-message-group class="gap-6">
              @for (msg of store.activeThread().messages; track msg.id) {
                @if (msg.role === 'user') {
                  <lk-message align="end">
                    <lk-message-avatar
                      class="size-8 border border-border bg-muted text-xs font-semibold text-foreground"
                    >
                      You
                    </lk-message-avatar>
                    <lk-message-content>
                      @if (msg.attachments && msg.attachments.length > 0) {
                        <lk-attachment-group class="justify-end">
                          @for (att of msg.attachments; track att.id) {
                            <lk-attachment size="sm">
                              <lk-attachment-media
                                [variant]="
                                  att.mediaType.startsWith('image/') && att.url ? 'image' : 'icon'
                                "
                              >
                                @if (att.mediaType.startsWith('image/') && att.url) {
                                  <img [src]="att.url" [alt]="att.filename" />
                                } @else {
                                  <lk-icon [icon]="FileTextIcon" class="size-4" />
                                }
                              </lk-attachment-media>
                              <lk-attachment-content>
                                <lk-attachment-title>{{ att.filename }}</lk-attachment-title>
                                <lk-attachment-description>
                                  {{ formatBytes(att.size) }}
                                </lk-attachment-description>
                              </lk-attachment-content>
                            </lk-attachment>
                          }
                        </lk-attachment-group>
                      }
                      <lk-bubble variant="default" align="end">
                        <lk-bubble-content>{{ msg.content }}</lk-bubble-content>
                      </lk-bubble>
                      <lk-message-footer>{{ msg.timestamp }}</lk-message-footer>
                    </lk-message-content>
                  </lk-message>
                } @else {
                  <lk-message align="start">
                    <lk-message-avatar
                      class="size-8 border border-border bg-primary text-xs font-semibold text-primary-foreground"
                    >
                      AI
                    </lk-message-avatar>
                    <lk-message-content>
                      <lk-message-header class="gap-2 px-0">
                        <span class="font-medium text-foreground">
                          {{ store.modelNameFor(msg.modelId) }}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span class="tabular-nums">{{ msg.timestamp }}</span>
                      </lk-message-header>

                      <lk-message-branch
                        [branch]="msg.activeBranchIndex ?? 0"
                        (branchChange)="onBranchChange(msg.id, $event)"
                      >
                        <lk-message-branch-content>
                          @for (
                            branch of msg.branches ?? [];
                            track branch.id;
                            let branchIdx = $index
                          ) {
                            <lk-message-branch-item [index]="branchIdx">
                              @if (branch.reasoning || branch.isReasoningStreaming) {
                                <lk-reasoning
                                  [isStreaming]="!!branch.isReasoningStreaming"
                                  [duration]="branch.reasoningDuration"
                                  [defaultOpen]="!!branch.isReasoningStreaming || msg.id === 'msg-2'"
                                  class="mb-3"
                                >
                                  <lk-reasoning-trigger />
                                  <lk-reasoning-content [content]="branch.reasoning ?? ''" />
                                </lk-reasoning>
                              }

                              @if (branch.sources.length > 0) {
                                <lk-sources class="mb-3">
                                  <lk-sources-trigger [count]="branch.sources.length" />
                                  <lk-sources-content>
                                    @for (source of branch.sources; track source.href) {
                                      <lk-source [href]="source.href" [title]="source.title" />
                                    }
                                  </lk-sources-content>
                                </lk-sources>
                              }

                              <lk-message-response
                                [content]="branch.content"
                                [streaming]="!!branch.isStreaming"
                              />
                            </lk-message-branch-item>
                          }
                        </lk-message-branch-content>

                        <lk-message-toolbar>
                          <lk-message-branch-selector>
                            <button lkMessageBranchPrevious></button>
                            <lk-message-branch-page />
                            <button lkMessageBranchNext></button>
                          </lk-message-branch-selector>

                          <lk-message-actions>
                            <button
                              lkMessageAction
                              tooltip="Copy response"
                              (click)="copyActiveBranch(msg)"
                            >
                              <lucide-icon
                                [img]="store.copiedMessageId() === msg.id ? CheckIcon : CopyIcon"
                                class="size-3.5"
                                aria-hidden="true"
                              />
                            </button>
                            <button
                              lkMessageAction
                              tooltip="Regenerate response"
                              [disabled]="store.chatStatus() === 'streaming'"
                              (click)="store.regenerateResponse(msg.id)"
                            >
                              <lucide-icon
                                [img]="RefreshCwIcon"
                                class="size-3.5"
                                aria-hidden="true"
                              />
                            </button>
                            <button
                              lkMessageAction
                              tooltip="Helpful"
                              [class]="
                                msg.feedback === 'up'
                                  ? 'bg-accent text-foreground'
                                  : ''
                              "
                              (click)="store.setFeedback(msg.id, 'up')"
                            >
                              <lucide-icon
                                [img]="ThumbsUpIcon"
                                class="size-3.5"
                                aria-hidden="true"
                              />
                            </button>
                            <button
                              lkMessageAction
                              tooltip="Not helpful"
                              [class]="
                                msg.feedback === 'down'
                                  ? 'bg-accent text-foreground'
                                  : ''
                              "
                              (click)="store.setFeedback(msg.id, 'down')"
                            >
                              <lucide-icon
                                [img]="ThumbsDownIcon"
                                class="size-3.5"
                                aria-hidden="true"
                              />
                            </button>
                          </lk-message-actions>
                        </lk-message-toolbar>
                      </lk-message-branch>
                    </lk-message-content>
                  </lk-message>
                }
              }
            </lk-message-group>
          }
        </lk-conversation-content>

        <button lkConversationScrollButton></button>
      </lk-conversation>
    </div>

    <!-- Docked Suggestions & Prompt Composer -->
    <footer class="shrink-0 border-t border-border/60 bg-background/90 px-4 pt-2.5 pb-4 backdrop-blur-xs">
      <div class="mx-auto flex w-full max-w-3xl flex-col gap-2.5">
        @if (promptError()) {
          <p role="alert" class="text-xs text-destructive">{{ promptError() }}</p>
        }

        <lk-suggestions>
          @for (item of store.suggestions; track item.label) {
            <button
              lkSuggestion
              [suggestion]="item.prompt"
              class="h-7 px-3 text-xs whitespace-nowrap"
              (suggestionClick)="handleSuggestion($event)"
            >
              {{ item.label }}
            </button>
          }
        </lk-suggestions>

        <lk-prompt-input
          [maxFiles]="5"
          [maxFileSize]="10 * 1024 * 1024"
          [status]="store.chatStatus()"
          (promptSubmit)="handlePromptSubmit($event)"
          (promptStop)="store.stopStreaming()"
          (promptError)="onPromptError($event)"
        >
          <lk-prompt-input-header>
            <lk-prompt-input-attachments />
          </lk-prompt-input-header>

          <lk-prompt-input-body>
            <textarea
              lkPromptInputTextarea
              [placeholder]="
                micListening()
                  ? 'Listening for voice input... (click microphone to stop)'
                  : 'Ask anything, drop files, or press Enter to send...'
              "
            ></textarea>
          </lk-prompt-input-body>

          <lk-prompt-input-footer>
            <lk-prompt-input-tools>
              <lk-prompt-input-action-menu>
                <button
                  [lkPromptInputActionMenuTrigger]="plusMenuTpl"
                  aria-label="Attach photos or files"
                ></button>
                <ng-template #plusMenuTpl>
                  <lk-prompt-input-action-menu-content>
                    <button lkPromptInputActionAddAttachments label="Add photos or files"></button>
                  </lk-prompt-input-action-menu-content>
                </ng-template>
              </lk-prompt-input-action-menu>

              <button
                lkPromptInputButton
                [pressed]="store.webSearchEnabled()"
                (click)="store.toggleWebSearch()"
              >
                <lucide-icon [img]="GlobeIcon" class="size-3.5" aria-hidden="true" />
                <span>Search</span>
              </button>

              <button lkPromptInputSpeechButton [(listening)]="micListening"></button>

              <lk-model-selector [(open)]="modelSelectorOpen">
                <button
                  lkModelSelectorTrigger
                  variant="ghost"
                  size="sm"
                  class="h-7 gap-1.5 px-2 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <lk-model-selector-logo
                    [provider]="store.activeModel().provider"
                    class="size-4 text-[9px]"
                  />
                  <span class="max-w-32 truncate">{{ store.activeModel().name }}</span>
                  <lucide-icon
                    [img]="ChevronDownIcon"
                    class="size-3 opacity-60"
                    aria-hidden="true"
                  />
                </button>

                <lk-model-selector-content title="Select AI Model">
                  <lk-model-selector-input placeholder="Search models..." />
                  <lk-model-selector-list>
                    <lk-model-selector-empty />
                    @for (group of groupedModels(); track group.name) {
                      <lk-model-selector-group [heading]="group.name">
                        @for (m of group.items; track m.id) {
                          <lk-model-selector-item
                            [value]="m.id"
                            [keywords]="[m.name, m.provider, m.summary]"
                            (select)="store.selectModel($event)"
                          >
                            <lk-model-selector-logo [provider]="m.provider" />
                            <div class="flex min-w-0 flex-1 flex-col">
                              <lk-model-selector-name>{{ m.name }}</lk-model-selector-name>
                              <span class="truncate text-xs text-muted-foreground">
                                {{ m.summary }}
                              </span>
                            </div>
                            @if (m.shortcut) {
                              <lk-model-selector-shortcut>{{ m.shortcut }}</lk-model-selector-shortcut>
                            }
                            @if (store.selectedModelId() === m.id) {
                              <lucide-icon
                                [img]="CheckIcon"
                                class="size-3.5 text-primary"
                                aria-hidden="true"
                              />
                            }
                          </lk-model-selector-item>
                        }
                      </lk-model-selector-group>
                    }
                  </lk-model-selector-list>
                </lk-model-selector-content>
              </lk-model-selector>
            </lk-prompt-input-tools>

            <button lkPromptInputSubmit></button>
          </lk-prompt-input-footer>
        </lk-prompt-input>
      </div>
    </footer>
  `,
})
export class ChatUiComponent {
  protected readonly store = inject(ExamplesChatStore);
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly CheckIcon = CheckIcon;
  protected readonly ChevronDownIcon = ChevronDownIcon;
  protected readonly CopyIcon = CopyIcon;
  protected readonly DownloadIcon = DownloadIcon;
  protected readonly FileTextIcon = FileTextIcon;
  protected readonly GlobeIcon = GlobeIcon;
  protected readonly MessageSquarePlusIcon = MessageSquarePlusIcon;
  protected readonly RefreshCwIcon = RefreshCwIcon;
  protected readonly RotateCcwIcon = RotateCcwIcon;
  protected readonly ThumbsDownIcon = ThumbsDownIcon;
  protected readonly ThumbsUpIcon = ThumbsUpIcon;

  protected readonly modelSelectorOpen = signal(false);
  protected readonly micListening = signal(false);
  protected readonly promptError = signal<string | null>(null);

  protected readonly groupedModels = computed(() => {
    const groups = new Map<string, ChatModelOption[]>();
    for (const model of this.store.models) {
      const list = groups.get(model.group) ?? [];
      list.push(model);
      groups.set(model.group, list);
    }
    return Array.from(groups.entries()).map(([name, items]) => ({ name, items }));
  });

  protected handlePromptSubmit(message: PromptSubmitMessage): void {
    this.promptError.set(null);
    this.store.sendMessage(message.text, message.files);
  }

  protected handleSuggestion(prompt: string): void {
    this.promptError.set(null);
    this.store.sendMessage(prompt, []);
  }

  protected onPromptError(err: PromptInputError): void {
    this.promptError.set(err.message);
  }

  protected onBranchChange(messageId: string, branchIndex: number | undefined): void {
    if (branchIndex !== undefined) {
      this.store.setMessageBranch(messageId, branchIndex);
    }
  }

  protected copyActiveBranch(msg: ChatMessage): void {
    const branches = msg.branches ?? [];
    const active = branches[msg.activeBranchIndex ?? 0] ?? branches[0];
    if (active) {
      this.store.copyBranchContent(msg.id, active.content);
    }
  }

  protected downloadTranscript(): void {
    const markdown = messagesToMarkdown(this.store.exportableMessages());
    if (!this.isBrowser || !markdown) return;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = this.doc.createElement('a');
    link.href = url;
    link.download = 'chat-ui-transcript.md';
    link.click();
    URL.revokeObjectURL(url);
  }

  protected formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
