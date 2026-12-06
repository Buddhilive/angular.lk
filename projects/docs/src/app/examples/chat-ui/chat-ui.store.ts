import { computed, Injectable, OnDestroy, signal } from '@angular/core';
import type { ChatSubmitStatus, ConversationMessageExport, PromptAttachmentFile } from 'lk';
import {
  buildSimulatedResponse,
  CHAT_MODELS,
  CHAT_SUGGESTIONS,
  INITIAL_CHAT_THREADS,
} from './chat-ui.data';
import type {
  ChatAttachmentItem,
  ChatMessage,
  ChatModelOption,
  ChatResponseBranch,
  ChatThread,
} from './chat-ui.models';

let nextUid = 1000;
function uid(prefix: string): string {
  nextUid += 1;
  return `${prefix}-${Date.now()}-${nextUid}`;
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

@Injectable({ providedIn: 'root' })
export class ExamplesChatStore implements OnDestroy {
  readonly models = CHAT_MODELS;
  readonly suggestions = CHAT_SUGGESTIONS;

  readonly threads = signal<readonly ChatThread[]>(INITIAL_CHAT_THREADS);
  readonly activeThreadId = signal<string>(INITIAL_CHAT_THREADS[0].id);
  readonly selectedModelId = signal<string>(CHAT_MODELS[0].id);
  readonly webSearchEnabled = signal<boolean>(true);
  readonly chatStatus = signal<ChatSubmitStatus>('ready');
  readonly copiedMessageId = signal<string | null>(null);

  private activeStreamTimer: ReturnType<typeof setTimeout> | null = null;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  readonly activeThread = computed<ChatThread>(
    () =>
      this.threads().find((t) => t.id === this.activeThreadId()) ??
      this.threads()[0] ?? {
        id: 'empty',
        title: 'New Chat',
        updatedAt: 'Just now',
        modelId: this.selectedModelId(),
        messages: [],
      },
  );

  readonly activeModel = computed<ChatModelOption>(
    () => this.models.find((m) => m.id === this.selectedModelId()) ?? this.models[0],
  );

  readonly exportableMessages = computed<readonly ConversationMessageExport[]>(() =>
    this.activeThread().messages.map((msg) => {
      if (msg.role === 'user') {
        return {
          role: 'User',
          content: msg.content ?? '',
          timestamp: msg.timestamp,
        };
      }
      const branches = msg.branches ?? [];
      const activeIdx = msg.activeBranchIndex ?? 0;
      const activeBranch = branches[activeIdx] ?? branches[0];
      return {
        role: `Assistant (${this.modelNameFor(msg.modelId)})`,
        content: activeBranch?.content ?? '',
        timestamp: msg.timestamp,
      };
    }),
  );

  ngOnDestroy(): void {
    this.cancelActiveStream();
    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }
  }

  modelNameFor(modelId?: string): string {
    return this.models.find((m) => m.id === modelId)?.name ?? this.activeModel().name;
  }

  selectModel(modelId: string): void {
    this.selectedModelId.set(modelId);
    const currentId = this.activeThreadId();
    this.threads.update((list) =>
      list.map((t) => (t.id === currentId ? { ...t, modelId } : t)),
    );
  }

  toggleWebSearch(): void {
    this.webSearchEnabled.update((prev) => !prev);
  }

  selectThread(threadId: string): void {
    if (threadId === this.activeThreadId()) return;
    this.cancelActiveStream();
    this.chatStatus.set('ready');
    this.activeThreadId.set(threadId);
    const target = this.threads().find((t) => t.id === threadId);
    if (target) {
      this.selectedModelId.set(target.modelId);
    }
  }

  createNewChat(): void {
    this.cancelActiveStream();
    this.chatStatus.set('ready');
    const newThread: ChatThread = {
      id: uid('thread'),
      title: 'New Chat',
      updatedAt: 'Just now',
      modelId: this.selectedModelId(),
      messages: [],
    };
    this.threads.update((list) => [newThread, ...list]);
    this.activeThreadId.set(newThread.id);
  }

  deleteThread(threadId: string): void {
    if (threadId === this.activeThreadId()) {
      this.cancelActiveStream();
      this.chatStatus.set('ready');
    }

    const remaining = this.threads().filter((t) => t.id !== threadId);
    if (remaining.length === 0) {
      const fresh: ChatThread = {
        id: uid('thread'),
        title: 'New Chat',
        updatedAt: 'Just now',
        modelId: this.selectedModelId(),
        messages: [],
      };
      this.threads.set([fresh]);
      this.activeThreadId.set(fresh.id);
      return;
    }

    this.threads.set(remaining);
    if (this.activeThreadId() === threadId) {
      this.activeThreadId.set(remaining[0].id);
      this.selectedModelId.set(remaining[0].modelId);
    }
  }

  clearActiveThread(): void {
    this.cancelActiveStream();
    this.chatStatus.set('ready');
    const targetId = this.activeThreadId();
    this.threads.update((list) =>
      list.map((t) =>
        t.id === targetId
          ? { ...t, title: 'New Chat', updatedAt: 'Just now', messages: [] }
          : t,
      ),
    );
  }

  sendMessage(text: string, files: readonly PromptAttachmentFile[] = []): void {
    const trimmed = text.trim();
    if (!trimmed && files.length === 0) return;

    this.cancelActiveStream();

    const attachments: ChatAttachmentItem[] = files.map((f) => ({
      id: f.id,
      filename: f.filename,
      mediaType: f.mediaType,
      size: f.size,
      url: f.url,
    }));

    const userPrompt = trimmed || `Analyze attached ${attachments.map((a) => a.filename).join(', ')}`;
    const threadId = this.activeThreadId();
    const model = this.activeModel();
    const timestamp = formatTime();

    const userMsg: ChatMessage = {
      id: uid('msg'),
      role: 'user',
      timestamp,
      content: userPrompt,
      attachments,
    };

    const branchId = uid('branch');
    const assistantMsgId = uid('msg');
    const assistantMsg: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      timestamp,
      modelId: model.id,
      activeBranchIndex: 0,
      feedback: null,
      branches: [
        {
          id: branchId,
          reasoning: '',
          isReasoningStreaming: true,
          sources: [],
          content: '',
          isStreaming: true,
        },
      ],
    };

    this.threads.update((list) =>
      list.map((t) => {
        if (t.id !== threadId) return t;
        const isFirstTurn = t.messages.length === 0;
        const nextTitle = isFirstTurn
          ? userPrompt.length > 42
            ? `${userPrompt.slice(0, 42).trimEnd()}…`
            : userPrompt
          : t.title;
        return {
          ...t,
          title: nextTitle,
          updatedAt: 'Just now',
          modelId: model.id,
          messages: [...t.messages, userMsg, assistantMsg],
        };
      }),
    );

    const payload = buildSimulatedResponse({
      prompt: userPrompt,
      modelName: model.name,
      webSearch: this.webSearchEnabled(),
      attachmentNames: attachments.map((a) => a.filename),
      variantIndex: 0,
    });

    this.runStreamSimulation(threadId, assistantMsgId, branchId, payload);
  }

  regenerateResponse(assistantMsgId: string): void {
    const thread = this.activeThread();
    const msgIdx = thread.messages.findIndex((m) => m.id === assistantMsgId);
    if (msgIdx === -1) return;

    const targetMsg = thread.messages[msgIdx];
    if (targetMsg.role !== 'assistant') return;

    const prevUserMsg = [...thread.messages.slice(0, msgIdx)]
      .reverse()
      .find((m) => m.role === 'user');
    const prompt = prevUserMsg?.content ?? 'Provide an alternative technical explanation.';
    const attachmentNames = (prevUserMsg?.attachments ?? []).map((a) => a.filename);
    const nextVariantIdx = (targetMsg.branches ?? []).length;

    this.cancelActiveStream();

    const newBranchId = uid('branch');
    const model = this.activeModel();
    const newBranch: ChatResponseBranch = {
      id: newBranchId,
      reasoning: '',
      isReasoningStreaming: true,
      sources: [],
      content: '',
      isStreaming: true,
    };

    this.threads.update((list) =>
      list.map((t) => {
        if (t.id !== thread.id) return t;
        return {
          ...t,
          updatedAt: 'Just now',
          messages: t.messages.map((m) => {
            if (m.id !== assistantMsgId) return m;
            const nextBranches = [...(m.branches ?? []), newBranch];
            return {
              ...m,
              modelId: model.id,
              activeBranchIndex: nextBranches.length - 1,
              branches: nextBranches,
            };
          }),
        };
      }),
    );

    const payload = buildSimulatedResponse({
      prompt,
      modelName: model.name,
      webSearch: this.webSearchEnabled(),
      attachmentNames,
      variantIndex: nextVariantIdx,
    });

    this.runStreamSimulation(thread.id, assistantMsgId, newBranchId, payload);
  }

  setMessageBranch(messageId: string, branchIndex: number): void {
    const threadId = this.activeThreadId();
    this.threads.update((list) =>
      list.map((t) => {
        if (t.id !== threadId) return t;
        return {
          ...t,
          messages: t.messages.map((m) =>
            m.id === messageId ? { ...m, activeBranchIndex: branchIndex } : m,
          ),
        };
      }),
    );
  }

  setFeedback(messageId: string, vote: 'up' | 'down'): void {
    const threadId = this.activeThreadId();
    this.threads.update((list) =>
      list.map((t) => {
        if (t.id !== threadId) return t;
        return {
          ...t,
          messages: t.messages.map((m) => {
            if (m.id !== messageId) return m;
            return { ...m, feedback: m.feedback === vote ? null : vote };
          }),
        };
      }),
    );
  }

  copyBranchContent(messageId: string, content: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(content);
    }
    this.copiedMessageId.set(messageId);
    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.copiedMessageId.set(null);
      this.copyTimer = null;
    }, 1600);
  }

  stopStreaming(): void {
    this.cancelActiveStream();
    this.chatStatus.set('ready');
    this.threads.update((list) =>
      list.map((t) => ({
        ...t,
        messages: t.messages.map((m) =>
          m.role === 'assistant'
            ? {
                ...m,
                branches: m.branches?.map((b) =>
                  b.isStreaming || b.isReasoningStreaming
                    ? {
                        ...b,
                        isReasoningStreaming: false,
                        isStreaming: false,
                        content: b.content || '_Generation stopped._',
                      }
                    : b,
                ),
              }
            : m,
        ),
      })),
    );
  }

  private runStreamSimulation(
    threadId: string,
    messageId: string,
    branchId: string,
    payload: {
      reasoning: string;
      sources: readonly { title: string; href: string }[];
      content: string;
    },
  ): void {
    this.chatStatus.set('submitted');

    const reasoningWords = payload.reasoning.split(/(\s+)/);
    const contentWords = payload.content.split(/(\s+)/);
    let rIdx = 0;
    let cIdx = 0;
    const startedAt = Date.now();

    const stepReasoning = () => {
      this.chatStatus.set('streaming');
      if (rIdx < reasoningWords.length) {
        const chunk = reasoningWords.slice(rIdx, rIdx + 3).join('');
        rIdx += 3;
        this.patchBranch(threadId, messageId, branchId, (b) => ({
          ...b,
          reasoning: (b.reasoning ?? '') + chunk,
          isReasoningStreaming: true,
        }));
        this.activeStreamTimer = setTimeout(stepReasoning, 32);
        return;
      }

      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      this.patchBranch(threadId, messageId, branchId, (b) => ({
        ...b,
        isReasoningStreaming: false,
        reasoningDuration: elapsed,
        sources: payload.sources,
      }));
      this.activeStreamTimer = setTimeout(stepContent, 140);
    };

    const stepContent = () => {
      if (cIdx < contentWords.length) {
        const chunk = contentWords.slice(cIdx, cIdx + 4).join('');
        cIdx += 4;
        this.patchBranch(threadId, messageId, branchId, (b) => ({
          ...b,
          content: b.content + chunk,
          isStreaming: true,
        }));
        this.activeStreamTimer = setTimeout(stepContent, 26);
        return;
      }

      this.patchBranch(threadId, messageId, branchId, (b) => ({
        ...b,
        isStreaming: false,
      }));
      this.chatStatus.set('ready');
      this.activeStreamTimer = null;
    };

    this.activeStreamTimer = setTimeout(stepReasoning, 220);
  }

  private patchBranch(
    threadId: string,
    messageId: string,
    branchId: string,
    updater: (branch: ChatResponseBranch) => ChatResponseBranch,
  ): void {
    this.threads.update((list) =>
      list.map((t) => {
        if (t.id !== threadId) return t;
        return {
          ...t,
          messages: t.messages.map((m) => {
            if (m.id !== messageId) return m;
            return {
              ...m,
              branches: m.branches?.map((b) => (b.id === branchId ? updater(b) : b)),
            };
          }),
        };
      }),
    );
  }

  private cancelActiveStream(): void {
    if (this.activeStreamTimer !== null) {
      clearTimeout(this.activeStreamTimer);
      this.activeStreamTimer = null;
    }
  }
}
