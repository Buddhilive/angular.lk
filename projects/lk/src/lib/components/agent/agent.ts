import { Component, computed, Directive, inject, input, model } from '@angular/core';
import { BotIcon, ChevronDownIcon, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { LkBadge } from '../badge';
import { LkCodeBlock } from '../code-block';
import {
  LK_COLLAPSIBLE,
  LkCollapsible,
  LkCollapsibleContent,
  LkCollapsibleTrigger,
} from '../collapsible';

/**
 * Card displaying an AI agent's identity, model, instructions, registered tools, and output schema.
 */
@Directive({
  selector: 'lk-agent, [lkAgent]',
  host: {
    'data-slot': 'agent',
    '[class]': 'hostClass()',
  },
})
export class LkAgent {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('block w-full rounded-lg border border-border bg-card text-card-foreground text-sm', this.class()),
  );
}

@Component({
  selector: 'lk-agent-header',
  imports: [LkBadge, LucideAngularModule],
  host: {
    'data-slot': 'agent-header',
    '[class]': 'hostClass()',
  },
  template: `
    <div class="flex min-w-0 items-center gap-2">
      <lucide-icon [img]="BotIcon" class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span class="truncate font-semibold text-foreground">{{ name() }}</span>
      @if (modelName()) {
        <lk-badge variant="secondary" class="font-mono text-xs">{{ modelName() }}</lk-badge>
      }
    </div>
    <ng-content />
  `,
})
export class LkAgentHeader {
  protected readonly BotIcon = BotIcon;
  readonly name = input.required<string>();
  readonly modelName = input<string | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('flex items-center justify-between gap-2 border-b border-border px-4 py-3', this.class()),
  );
}

@Directive({
  selector: 'lk-agent-content, [lkAgentContent]',
  host: {
    'data-slot': 'agent-content',
    '[class]': 'hostClass()',
  },
})
export class LkAgentContent {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block space-y-4 p-4', this.class()));
}

@Component({
  selector: 'lk-agent-instructions',
  host: {
    'data-slot': 'agent-instructions',
    '[class]': 'hostClass()',
  },
  template: `
    <span class="text-xs font-medium text-muted-foreground">Instructions</span>
    <div class="rounded-md bg-muted/50 p-3 text-sm leading-relaxed text-muted-foreground">
      <ng-content />
    </div>
  `,
})
export class LkAgentInstructions {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block space-y-2', this.class()));
}

@Component({
  selector: 'lk-agent-tools',
  host: {
    'data-slot': 'agent-tools',
    '[class]': 'hostClass()',
  },
  template: `
    <span class="text-xs font-medium text-muted-foreground">Tools</span>
    <div class="space-y-1.5 rounded-md border border-border divide-y divide-border">
      <ng-content />
    </div>
  `,
})
export class LkAgentTools {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block space-y-2', this.class()));
}

@Component({
  selector: 'lk-agent-tool',
  imports: [LkCollapsible, LkCollapsibleTrigger, LkCollapsibleContent, LkCodeBlock, LucideAngularModule],
  template: `
    <lk-collapsible [(open)]="open" class="px-3 py-2">
      <div lkCollapsibleTrigger class="flex w-full items-center justify-between gap-2 text-left text-xs">
        <span class="truncate font-mono font-medium text-foreground">{{ name() }}</span>
        @if (description()) {
          <span class="truncate text-muted-foreground">{{ description() }}</span>
        }
        <lucide-icon
          [img]="ChevronDownIcon"
          class="ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-200"
          [class.rotate-180]="open()"
          aria-hidden="true"
        />
      </div>
      <lk-collapsible-content class="pt-2">
        @if (schema()) {
          <lk-code-block [code]="formattedSchema()" language="json" />
        }
        <ng-content />
      </lk-collapsible-content>
    </lk-collapsible>
  `,
})
export class LkAgentTool {
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly name = input.required<string>();
  readonly description = input<string | undefined>(undefined);
  readonly schema = input<unknown>(undefined);
  readonly open = model(false);

  protected readonly formattedSchema = computed(() => {
    const val = this.schema();
    if (typeof val === 'string') return val;
    try {
      return JSON.stringify(val ?? {}, null, 2);
    } catch {
      return String(val);
    }
  });
}

@Component({
  selector: 'lk-agent-output',
  imports: [LkCodeBlock],
  host: {
    'data-slot': 'agent-output',
    '[class]': 'hostClass()',
  },
  template: `
    <span class="text-xs font-medium text-muted-foreground">Output Schema</span>
    <lk-code-block [code]="schema()" [language]="language()" />
  `,
})
export class LkAgentOutput {
  readonly schema = input.required<string>();
  readonly language = input<string>('typescript');
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block space-y-2', this.class()));
}
