import { booleanAttribute, Component, computed, Directive, inject, input, model } from '@angular/core';
import { ChevronDownIcon, FileIcon, LucideAngularModule } from 'lucide-angular';
import { cn } from '../../utils/cn';
import { buttonVariants, type ButtonSize, type ButtonVariant } from '../button';
import {
  LK_COLLAPSIBLE,
  LkCollapsibleContent,
} from '../collapsible';

/**
 * Card-framed agent queue container displaying pending and completed tasks/messages.
 */
@Directive({
  selector: 'lk-queue, [lkQueue]',
  host: {
    'data-slot': 'queue',
    '[class]': 'hostClass()',
  },
})
export class LkQueue {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'flex w-full flex-col gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-card-foreground',
      this.class(),
    ),
  );
}

/**
 * Collapsible section inside `LkQueue` (e.g., "Upcoming", "Completed").
 */
@Component({
  selector: 'lk-queue-section',
  providers: [{ provide: LK_COLLAPSIBLE, useExisting: LkQueueSection }],
  host: {
    'data-slot': 'queue-section',
    '[attr.data-state]': 'open() ? "open" : "closed"',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class LkQueueSection {
  readonly open = model(true);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('block w-full', this.class()));

  toggle(): void {
    if (this.disabled()) return;
    this.open.update((prev) => !prev);
  }
}

@Component({
  selector: 'lk-queue-section-trigger',
  imports: [LucideAngularModule],
  template: `
    <button
      type="button"
      data-slot="queue-section-trigger"
      [class]="triggerClass()"
      [attr.aria-expanded]="collapsible.open()"
      [attr.data-state]="collapsible.open() ? 'open' : 'closed'"
      (click)="collapsible.toggle()"
    >
      <lucide-icon
        [img]="ChevronDownIcon"
        class="size-3.5 shrink-0 transition-transform duration-200"
        [class.-rotate-90]="!collapsible.open()"
        aria-hidden="true"
      />
      <ng-content />
    </button>
  `,
})
export class LkQueueSectionTrigger {
  protected readonly collapsible = inject(LK_COLLAPSIBLE);
  protected readonly ChevronDownIcon = ChevronDownIcon;
  readonly class = input<string>('');

  protected readonly triggerClass = computed(() =>
    cn(
      'flex w-full items-center gap-2 rounded-md bg-muted/50 px-2.5 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
      this.class(),
    ),
  );
}

@Component({
  selector: 'lk-queue-section-label',
  host: {
    'data-slot': 'queue-section-label',
    '[class]': 'hostClass()',
  },
  template: `
    <ng-content />
    <span class="truncate">{{ label() }}</span>
    @if (count() !== undefined) {
      <span class="ml-auto font-mono text-xs text-muted-foreground tabular-nums">({{ count() }})</span>
    }
  `,
})
export class LkQueueSectionLabel {
  readonly label = input.required<string>();
  readonly count = input<number | undefined>(undefined);
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn('flex flex-1 items-center gap-2', this.class()),
  );
}

@Component({
  selector: 'lk-queue-section-content',
  imports: [LkCollapsibleContent],
  template: `
    <lk-collapsible-content>
      <div class="pt-1.5"><ng-content /></div>
    </lk-collapsible-content>
  `,
})
export class LkQueueSectionContent {}

@Directive({
  selector: 'lk-queue-list, ul[lkQueueList]',
  host: {
    'data-slot': 'queue-list',
    role: 'list',
    '[class]': 'hostClass()',
  },
})
export class LkQueueList {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex max-h-56 flex-col gap-1 overflow-y-auto pr-1', this.class()),
  );
}

@Directive({
  selector: 'lk-queue-item, li[lkQueueItem]',
  host: {
    'data-slot': 'queue-item',
    role: 'listitem',
    '[attr.data-completed]': 'completed() ? "true" : null',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItem {
  readonly completed = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'group flex items-start gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-muted/60',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-queue-item-indicator, span[lkQueueItemIndicator]',
  host: {
    'data-slot': 'queue-item-indicator',
    'aria-hidden': 'true',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItemIndicator {
  readonly completed = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'mt-1.5 inline-block size-2.5 shrink-0 rounded-full border',
      this.completed()
        ? 'border-muted-foreground/30 bg-muted-foreground/30'
        : 'border-muted-foreground bg-transparent',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-queue-item-content, span[lkQueueItemContent]',
  host: {
    'data-slot': 'queue-item-content',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItemContent {
  readonly completed = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'line-clamp-1 flex-1 text-sm wrap-break-word',
      this.completed() ? 'text-muted-foreground/60 line-through' : 'text-foreground',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-queue-item-description, div[lkQueueItemDescription]',
  host: {
    'data-slot': 'queue-item-description',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItemDescription {
  readonly completed = input(false, { transform: booleanAttribute });
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(
      'text-xs text-muted-foreground',
      this.completed() ? 'line-through opacity-60' : '',
      this.class(),
    ),
  );
}

@Directive({
  selector: 'lk-queue-item-actions, div[lkQueueItemActions]',
  host: {
    'data-slot': 'queue-item-actions',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItemActions {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100', this.class()),
  );
}

@Directive({
  selector: 'button[lkQueueItemAction], lk-queue-item-action',
  host: {
    'data-slot': 'queue-item-action',
    type: 'button',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItemAction {
  readonly variant = input<ButtonVariant>('ghost');
  readonly size = input<ButtonSize>('icon-xs');
  readonly class = input<string>('');

  protected readonly hostClass = computed(() =>
    cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.class()),
  );
}

@Directive({
  selector: 'lk-queue-item-attachment, div[lkQueueItemAttachment]',
  host: {
    'data-slot': 'queue-item-attachment',
    '[class]': 'hostClass()',
  },
})
export class LkQueueItemAttachment {
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn('mt-2 flex flex-wrap items-end gap-2', this.class()),
  );
}

@Component({
  selector: 'lk-queue-item-image',
  host: {
    'data-slot': 'queue-item-image',
    '[class]': 'hostClass()',
  },
  template: `
    <img [src]="src()" [alt]="alt()" class="size-8 rounded-sm border border-border object-cover" />
  `,
})
export class LkQueueItemImage {
  readonly src = input.required<string>();
  readonly alt = input<string>('');
  readonly class = input<string>('');
  protected readonly hostClass = computed(() => cn('inline-block shrink-0', this.class()));
}

@Component({
  selector: 'lk-queue-item-file',
  imports: [LucideAngularModule],
  host: {
    'data-slot': 'queue-item-file',
    '[class]': 'hostClass()',
  },
  template: `
    <lucide-icon [img]="FileIcon" class="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
    <span class="max-w-28 truncate"><ng-content /></span>
  `,
})
export class LkQueueItemFile {
  protected readonly FileIcon = FileIcon;
  readonly class = input<string>('');
  protected readonly hostClass = computed(() =>
    cn(
      'inline-flex items-center gap-1 rounded-sm border border-border bg-muted/60 px-1.5 py-0.5 text-xs text-foreground',
      this.class(),
    ),
  );
}
