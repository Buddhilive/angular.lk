import type { ChatSubmitStatus } from 'lk';

export interface ChatModelOption {
  readonly id: string;
  readonly name: string;
  readonly provider: 'google' | 'anthropic' | 'openai' | 'deepseek';
  readonly group: string;
  readonly summary: string;
  readonly shortcut?: string;
}

export interface ChatSourceLink {
  readonly title: string;
  readonly href: string;
}

export interface ChatAttachmentItem {
  readonly id: string;
  readonly filename: string;
  readonly mediaType: string;
  readonly size: number;
  readonly url?: string;
}

export interface ChatResponseBranch {
  readonly id: string;
  readonly reasoning?: string;
  readonly reasoningDuration?: number;
  readonly isReasoningStreaming?: boolean;
  readonly sources: readonly ChatSourceLink[];
  readonly content: string;
  readonly isStreaming?: boolean;
}

export interface ChatMessage {
  readonly id: string;
  readonly role: 'user' | 'assistant';
  readonly timestamp: string;
  readonly content?: string;
  readonly attachments?: readonly ChatAttachmentItem[];
  readonly modelId?: string;
  readonly activeBranchIndex?: number;
  readonly branches?: readonly ChatResponseBranch[];
  readonly feedback?: 'up' | 'down' | null;
}

export interface ChatThread {
  readonly id: string;
  readonly title: string;
  readonly updatedAt: string;
  readonly modelId: string;
  readonly messages: readonly ChatMessage[];
}

export interface ChatSuggestionItem {
  readonly label: string;
  readonly prompt: string;
}

export interface ChatWorkspaceStatus {
  readonly status: ChatSubmitStatus;
}
