import type {
  ChatModelOption,
  ChatSourceLink,
  ChatSuggestionItem,
  ChatThread,
} from './chat-ui.models';

export const CHAT_MODELS: readonly ChatModelOption[] = [
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    provider: 'google',
    group: 'Google',
    summary: 'Deep reasoning & coding',
    shortcut: '⌘1',
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'google',
    group: 'Google',
    summary: 'Low-latency multimodal',
    shortcut: '⌘2',
  },
  {
    id: 'claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'anthropic',
    group: 'Anthropic',
    summary: 'Structured synthesis',
    shortcut: '⌘3',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'openai',
    group: 'OpenAI',
    summary: 'General-purpose omni',
    shortcut: '⌘4',
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek R1',
    provider: 'deepseek',
    group: 'DeepSeek',
    summary: 'Step-by-step reasoning',
    shortcut: '⌘5',
  },
];

export const CHAT_SUGGESTIONS: readonly ChatSuggestionItem[] = [
  {
    label: 'Explain Angular 22 signals',
    prompt: 'How do signal(), computed(), and linkedSignal() work together in Angular 22?',
  },
  {
    label: 'Design an accessible dialog',
    prompt: 'Show how to build an accessible modal dialog using native <dialog> and Angular.',
  },
  {
    label: 'Compare Tailwind v4 oklch tokens',
    prompt: 'Why does angular.lk use oklch color tokens in Tailwind CSS v4?',
  },
  {
    label: 'Stream Markdown safely',
    prompt: 'How does LkMessageResponse handle incomplete Markdown blocks during streaming?',
  },
];

export const INITIAL_CHAT_THREADS: readonly ChatThread[] = [
  {
    id: 'thread-signals-chat',
    title: 'Building AI Chat UI with angular.lk',
    updatedAt: 'Just now',
    modelId: 'gemini-2.5-pro',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        timestamp: '10:14 AM',
        content:
          'How do I structure a streaming AI chat interface in Angular using angular.lk components with reasoning traces and response branching?',
        attachments: [
          {
            id: 'att-seed-1',
            filename: 'chat-architecture.md',
            mediaType: 'text/markdown',
            size: 4280,
          },
        ],
      },
      {
        id: 'msg-2',
        role: 'assistant',
        timestamp: '10:14 AM',
        modelId: 'gemini-2.5-pro',
        activeBranchIndex: 0,
        feedback: null,
        branches: [
          {
            id: 'branch-1a',
            reasoning:
              '1. Inspect the user attachment `chat-architecture.md` and identify required layout primitives.\n2. Pair `LkConversation` for sticky auto-scroll with `LkMessageBranch` to support multi-version responses (`1 of N`).\n3. Render thinking steps inside `LkReasoning`, grounded links inside `LkSources`, and Markdown + Shiki code via `LkMessageResponse`.',
            reasoningDuration: 3,
            isReasoningStreaming: false,
            sources: [
              {
                title: 'angular.lk — Conversation & Message Scroller',
                href: '/ai-chat-ui/conversation',
              },
              {
                title: 'angular.lk — Prompt Input & Attachments',
                href: '/ai-chat-ui/prompt-input',
              },
              {
                title: 'angular.lk — Reasoning & Sources',
                href: '/ai-chat-ui/reasoning',
              },
            ],
            content: `Compose \`<lk-conversation>\`, \`<lk-message-branch>\`, and \`<lk-prompt-input>\` around a signal-backed message array. Each assistant turn owns an array of response branches so users can regenerate alternatives without losing prior answers.

\`\`\`ts
import { signal } from '@angular/core';
import { LkConversation, LkMessageResponse, LkPromptInput } from 'lk';

const messages = signal<ChatMessage[]>([]);
const status = signal<'ready' | 'streaming'>('ready');
\`\`\`

### Key building blocks

- **Auto-scrolling log**: \`<lk-conversation>\` tracks scroll position and reveals \`<button lkConversationScrollButton>\` when the user scrolls upward.
- **Collapsible reasoning**: \`<lk-reasoning [isStreaming]="branch.isReasoningStreaming">\` opens automatically while thinking and collapses with elapsed duration once finished.
- **Grounded citations**: \`<lk-sources>\` lists cited references cleanly above the response body.
- **Multimodal composer**: \`<lk-prompt-input>\` handles drag-and-drop files, clipboard paste, model switching, and stop-generation control.`,
            isStreaming: false,
          },
          {
            id: 'branch-1b',
            reasoning:
              'Alternative perspective: emphasize state modeling with Angular signals (`computed()` and `update()`) for zero-boilerplate streaming updates.',
            reasoningDuration: 2,
            isReasoningStreaming: false,
            sources: [
              {
                title: 'angular.lk — Message Branching Guide',
                href: '/ai-chat-ui/message',
              },
            ],
            content: `You can keep streaming state completely declarative with a signal store:

\`\`\`ts
appendToken(branchId: string, chunk: string): void {
  this.threads.update((list) =>
    list.map((thread) => ({
      ...thread,
      messages: thread.messages.map((msg) => ({
        ...msg,
        branches: msg.branches?.map((b) =>
          b.id === branchId ? { ...b, content: b.content + chunk } : b,
        ),
      })),
    })),
  );
}
\`\`\`

Because \`<lk-message-response>\` parses incomplete fenced code blocks gracefully while \`[streaming]="true"\`, tokens render smoothly without layout flicker.`,
            isStreaming: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-oklch-tokens',
    title: 'Tailwind v4 oklch Token System',
    updatedAt: '2h ago',
    modelId: 'claude-sonnet-4',
    messages: [
      {
        id: 'msg-201',
        role: 'user',
        timestamp: '08:40 AM',
        content: 'What makes oklch tokens better than HSL for dual-theme component libraries?',
      },
      {
        id: 'msg-202',
        role: 'assistant',
        timestamp: '08:40 AM',
        modelId: 'claude-sonnet-4',
        activeBranchIndex: 0,
        feedback: 'up',
        branches: [
          {
            id: 'branch-202a',
            reasoning:
              'Compare perceptual lightness uniformity in OKLCH against cylindrical HSL across light and dark mode surfaces.',
            reasoningDuration: 2,
            isReasoningStreaming: false,
            sources: [
              {
                title: 'angular.lk — Theming & CSS Tokens',
                href: '/get-started/theming',
              },
            ],
            content: `**OKLCH** models human perceptual lightness (\`L\`), chroma (\`C\`), and hue (\`H\`), so adjusting lightness produces predictable WCAG 2.2 AA contrast across every hue.

| Property | HSL | OKLCH |
| :--- | :--- | :--- |
| Perceptual uniformity | Varies widely by hue | Consistent lightness \`L\` |
| Wide gamut support | sRGB bounded | Display-P3 ready |
| Relative color math | Unpredictable contrast | Safe \`oklch(from ...)\` |

In \`angular.lk\`, surfaces like \`--background\`, \`--card\`, and \`--sidebar\` stay balanced in both light and dark modes without manual per-hue tuning.`,
            isStreaming: false,
          },
        ],
      },
    ],
  },
  {
    id: 'thread-native-dialog',
    title: 'Native <dialog> vs CDK Overlay',
    updatedAt: 'Yesterday',
    modelId: 'gemini-2.5-flash',
    messages: [
      {
        id: 'msg-301',
        role: 'user',
        timestamp: 'Yesterday',
        content: 'When does angular.lk use native HTML elements instead of @angular/cdk?',
      },
      {
        id: 'msg-302',
        role: 'assistant',
        timestamp: 'Yesterday',
        modelId: 'gemini-2.5-flash',
        activeBranchIndex: 0,
        feedback: null,
        branches: [
          {
            id: 'branch-302a',
            reasoning:
              'Review angular.lk architecture conventions: native <dialog>, [popover], <details>, <select> first; CDK for complex keyboard menus and viewport positioning.',
            reasoningDuration: 1,
            isReasoningStreaming: false,
            sources: [],
            content: `\`angular.lk\` prioritizes native browser primitives wherever platform semantics already solve focus trapping, top-layer stacking, and keyboard dismissal:

- **Dialogs & Sheets**: Built on native \`<dialog>\` (\`showModal()\`) for top-layer promotion and \`Escape\` handling.
- **Accordions & Reasoning**: Driven by accessible state + smooth CSS grid-row transitions.
- **Menus & Comboboxes**: Use \`@angular/cdk/menu\` and \`@angular/cdk/overlay\` when roving tabindex, typeahead, or collision-aware positioning is needed.`,
            isStreaming: false,
          },
        ],
      },
    ],
  },
];

export interface SimulatedResponsePayload {
  readonly reasoning: string;
  readonly sources: readonly ChatSourceLink[];
  readonly content: string;
}

export function buildSimulatedResponse(params: {
  prompt: string;
  modelName: string;
  webSearch: boolean;
  attachmentNames: readonly string[];
  variantIndex: number;
}): SimulatedResponsePayload {
  const lower = params.prompt.toLowerCase();
  const hasAttachments = params.attachmentNames.length > 0;
  const attachmentNote = hasAttachments
    ? `Reviewed attached ${params.attachmentNames.length === 1 ? 'file' : 'files'} (${params.attachmentNames.join(', ')}). `
    : '';

  const webSources: ChatSourceLink[] = params.webSearch
    ? [
        { title: 'angular.lk — Component Registry', href: '/components' },
        { title: 'Angular 22 Signals Reference', href: '/get-started/installation' },
        { title: 'AI Elements Chat Patterns', href: '/ai-chat-ui/conversation' },
      ]
    : [];

  if (lower.includes('signal') || lower.includes('comput')) {
    if (params.variantIndex % 2 === 1) {
      return {
        reasoning: `${attachmentNote}Alternative framing requested for "${params.prompt.slice(0, 60)}". Focusing on practical component state patterns with linkedSignal() and computed().`,
        sources: webSources,
        content: `Here is a concise pattern using \`linkedSignal()\` alongside \`computed()\` in Angular 22 with **${params.modelName}**:

\`\`\`ts
import { computed, input, linkedSignal } from '@angular/core';

export class FilterPanel {
  readonly defaultFilter = input('all');
  readonly activeFilter = linkedSignal(() => this.defaultFilter());
  readonly summary = computed(() => \`Active filter: \${this.activeFilter()}\`);
}
\`\`\`

This keeps user overrides local while automatically resetting whenever the parent \`defaultFilter\` input changes.${hasAttachments ? `\n\n> Applied context from: **${params.attachmentNames.join(', ')}**` : ''}`,
      };
    }

    return {
      reasoning: `${attachmentNote}Analyzing Angular 22 reactive primitives (\`signal\`, \`computed\`, \`linkedSignal\`) and how they map cleanly to UI state.`,
      sources: webSources,
      content: `In Angular 22, reactive state flows through three complementary primitives:

1. **\`signal(initial)\`** — Holds mutable synchronous state that notifies dependents only when values change.
2. **\`computed(() => ...)\`** — Lazily derives memoized read-only state with automatic dependency tracking.
3. **\`linkedSignal(() => ...)\`** — Creates writable derived state that resets automatically when its source signal updates.

\`\`\`ts
const count = signal(2);
const doubled = computed(() => count() * 2);
const editable = linkedSignal(() => doubled());
\`\`\`

For chat interfaces, this keeps streaming message buffers, active branches, and scroll state deterministic without manual subscriptions.${hasAttachments ? `\n\nIncluded context from **${params.attachmentNames.join(', ')}**.` : ''}`,
    };
  }

  if (lower.includes('dialog') || lower.includes('modal') || lower.includes('accessible')) {
    return {
      reasoning: `${attachmentNote}Evaluating native <dialog> top-layer semantics, focus restoration, and WCAG 2.2 AA requirements.`,
      sources: webSources,
      content: `Using native \`<dialog>\` with \`showModal()\` gives you browser-managed top-layer stacking, backdrop inertness, and \`Escape\` key handling out of the box:

\`\`\`html
<lk-dialog [(open)]="isOpen">
  <button lkDialogTrigger variant="outline">Open Dialog</button>
  <lk-dialog-content>
    <lk-dialog-header>
      <lk-dialog-title>Confirm Action</lk-dialog-title>
      <lk-dialog-description>Changes apply immediately.</lk-dialog-description>
    </lk-dialog-header>
  </lk-dialog-content>
</lk-dialog>
\`\`\`

Prefer native \`<dialog>\` over custom \`z-index\` portals whenever modal blocking and keyboard trapping are required.${hasAttachments ? `\n\nReferenced attachment: **${params.attachmentNames.join(', ')}**.` : ''}`,
    };
  }

  if (lower.includes('oklch') || lower.includes('token') || lower.includes('tailwind')) {
    return {
      reasoning: `${attachmentNote}Comparing OKLCH perceptual color space against sRGB/HSL for theme tokens and contrast guarantees.`,
      sources: webSources,
      content: `\`angular.lk\` defines semantic design tokens in \`oklch()\` inside \`tokens.css\` so lightness shifts stay perceptually uniform across themes:

- **Predictable contrast**: Equal \`L\` deltas yield consistent readability across blues, greens, and neutrals.
- **Relative color syntax**: Hover and tinted surfaces derive cleanly via \`oklch(from var(--primary) ...)\`.
- **Single-class theme switch**: Toggling \`.dark\` on \`<html>\` updates every surface, border, and Shiki syntax block instantaneously.`,
    };
  }

  if (lower.includes('markdown') || lower.includes('stream')) {
    return {
      reasoning: `${attachmentNote}Tracing incremental Markdown rendering in LkMessageResponse during partial token chunks.`,
      sources: webSources,
      content: `\`<lk-message-response>\` handles streaming tokens in two passes:

1. **Immediate synchronous parse** via \`renderMarkdownSync(text, true)\` so incomplete fenced code blocks close gracefully without raw backtick flicker.
2. **Asynchronous Shiki enhancement** that upgrades completed code blocks with dual-theme syntax highlighting while cancelling stale renders via a monotonic token counter.

This keeps frame rates smooth even during rapid token bursts.`,
    };
  }

  if (params.variantIndex % 2 === 1) {
    return {
      reasoning: `${attachmentNote}Generating an alternative response branch for "${params.prompt.slice(0, 72)}" using ${params.modelName}${params.webSearch ? ' with web search grounding' : ''}.`,
      sources: webSources,
      content: `Here is an alternative structured breakdown from **${params.modelName}** for your request:

- **Context**: ${params.prompt}
- **Grounding**: ${params.webSearch ? 'Web search enabled with cited documentation links above.' : 'Direct model synthesis without external search.'}
${hasAttachments ? `- **Attachments**: ${params.attachmentNames.join(', ')}\n` : ''}
\`\`\`ts
// Example reactive handler in angular.lk
const reply = computed(() => \`Synthesized via \${model().name}\`);
\`\`\`

Use the branch selector (\`< 1 of 2 >\`) below to compare this variation side by side with the original answer.`,
    };
  }

  return {
    reasoning: `${attachmentNote}Parsing intent for "${params.prompt.slice(0, 72)}". Selecting structured Markdown response${params.webSearch ? ' and attaching grounded documentation sources' : ''} for ${params.modelName}.`,
    sources: webSources,
    content: `Here is a response from **${params.modelName}** addressing: *"${params.prompt}"*

### Summary

- **Composable primitives**: Built using \`LkConversation\`, \`LkMessageBranch\`, \`LkReasoning\`, \`LkSources\`, and \`LkPromptInput\`.
- **Search grounding**: ${params.webSearch ? 'Web search is **active** — cited references are attached in the collapsible sources tray above.' : 'Web search is currently **off**. Toggle **Search** in the prompt toolbar to include citations.'}
${hasAttachments ? `- **Attachments processed**: ${params.attachmentNames.map((n) => `\`${n}\``).join(', ')}\n` : ''}
\`\`\`ts
export function createChatTurn(prompt: string, model: string) {
  return { prompt, model, createdAt: new Date().toISOString() };
}
\`\`\`

You can copy this response, click **Regenerate** to stream another branch (\`1 of 2\`), or continue the thread below.`,
  };
}
